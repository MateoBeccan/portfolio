import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { spawn } from "node:child_process";
const require = createRequire(import.meta.url);
const puppeteer = require("puppeteer-core");
const server = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "-H", "127.0.0.1", "-p", "3678"], {stdio:"inherit"});
const base = "http://127.0.0.1:3678";
const folder = "docs/cv-privacy/02-images/after";
mkdirSync(folder, {recursive:true});
let browser;
try {
  for(let i=0;i<50;i++) {
    if(await fetch(base+"/es").catch(()=>null)) break;
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  browser = await puppeteer.launch({executablePath:process.env.CHROME, headless:true});
  const projects = new Set();
  async function testPortfolio(lang, theme) {
    const page = await browser.createBrowserContext().then(context=>context.newPage());
    page.setDefaultTimeout(12000);
    await page.emulateMediaFeatures([{name:"prefers-reduced-motion", value:"reduce"}]);
    await page.evaluateOnNewDocument(()=>{
      window.drafts=[];
      const click = HTMLAnchorElement.prototype.click;
      HTMLAnchorElement.prototype.click = function() {
        if(this.protocol!=="mailto:") return click.call(this);
        if(window.drafts.length) throw new Error("Test");
        window.drafts.push(this.href);
      };
    });
    await page.setRequestInterception(true);
    const unexpected = [];
    page.on("request", req => {
      if (!req.url().startsWith(base + "/") || req.method() !== "GET" || req.url().includes("example.org")) {
        unexpected.push(req.resourceType());
        return req.abort();
      }
      return req.continue();
    });
    const toggle = ".nav-menu-toggle";
    const mobile = () => page.$eval(toggle, el => !!el.offsetWidth);
    const key = k => page.keyboard.press(k);
    const focus = selector => page.$eval(selector, el => el === document.activeElement);
    const shot = name => page.screenshot({path:folder + "/" + name + ".png"});
    async function audit(selector) {
      const issues = await page.evaluate(async s => (await window.axe.run(s)).violations.map(v => [v.id,v.nodes[0].target,v.nodes[0].failureSummary]),selector);
      assert.deepEqual(issues, []);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    for (const width of [1440,768,390,320,375,1024,1280,1920,1136,1200]) {
      const tag = [lang,theme,width].join("-");
      console.log(tag);
      await page.setViewport({width,height:width===320?510:900});
      await page.goto(base+"/"+lang,{waitUntil:"load"});
      await page.waitForFunction(() => Object.keys(document.querySelector("nav")).some(k=>k.startsWith("__reactProps")));
      if (await page.evaluate(()=>document.documentElement.dataset.theme)!==theme) {
        await page.click(".theme-button");
        await page.reload();
      }
      await page.waitForFunction(t=>document.documentElement.dataset.theme===t,{},theme);
      await page.evaluate(()=>document.fonts.ready);
      await new Promise(resolve=>setTimeout(resolve,300));
      await page.addScriptTag({path:require.resolve("axe-core/axe.min.js")});
      const main = [390,768,1440].includes(width);
      if (main) {
        await audit("html");
        await shot(tag+"-home");
        for (const url of await page.$$eval("a[href*='/projects/']", els=>els.map(el=>el.href))) projects.add(url);
        if (await mobile()) {
          await page.focus(toggle);
          await key("Enter");
          await page.waitForSelector("#mobile-navigation:not([inert]) .nav-cv", {visible:true});
          await key("Tab");
          await page.waitForSelector("#mobile-navigation a:focus");
          await key("Escape");
          await page.waitForSelector(".nav-menu-toggle:focus[aria-expanded=false]");
        }
      }
      const hero = "#home button[aria-haspopup=dialog]";
      const dialog = "dialog[open]";
      const submit = "dialog[open] button[type=submit]";
      const close = "dialog[open] button[type=button]";
      async function open(selector, expected) {
        await page.focus(selector);
        assert(await focus(selector), tag + " " + selector);
        await key("Enter");
        await page.waitForSelector("#cv-fullName:focus");
        assert.equal(await page.$eval("#cv-locale", el=>el.value),expected);
        assert.equal(await page.$eval("#cv-fullName", el=>el.value),"");
      }
      async function dismiss(selector) {
        await key("Escape");
        await page.waitForSelector(selector+":focus");
        assert.equal(await page.$("dialog[open]"),null);
      }
      assert.equal((await page.$$("button[aria-haspopup=dialog]")).length,5);
      const small = await mobile();
      if (small) {
        await page.focus(toggle);
        await key("Enter");
        await page.waitForSelector("#mobile-navigation:not([inert]) .nav-cv", {visible:true});
      }
      const nav = small ? ".mobile-menu .nav-cv" : ".nav-desktop-actions .nav-cv";
      await open(nav,lang);
      await dismiss(small ? toggle : nav);
      for (const choice of ["es","en"]) {
        const contact = '#contact button[lang='+choice+']';
        await open(contact,choice);
        await dismiss(contact);
      }
      if(main) {
        await page.$eval("#contact", el=>el.scrollIntoView());
        await shot(tag+"-contact");
      }
      await page.evaluate(()=>window.scrollTo(0,0));
      await open(hero,lang);
      assert(await page.evaluate(() => {
        document.querySelector(".theme-button").focus();
        return document.activeElement.id === "cv-fullName" &&
          getComputedStyle(document.documentElement).overflowY === "hidden";
      }));
      const visible = async () => {
        assert(await page.$eval(dialog, el=>el.scrollWidth<=el.clientWidth && el.getBoundingClientRect().height<=innerHeight));
        if (main) await audit(dialog);
      };
      await visible();
      if(main) await shot(tag+"-initial");
      async function reverse() {
        await page.keyboard.down("Shift");
        await key("Tab");
        await page.keyboard.up("Shift");
      }
      await reverse();
      assert(await focus(close));
      await reverse();
      assert(await focus(submit));
      await key("Tab");
      assert(await focus(close));
      await key("Tab");
      await key("Enter");
      await page.waitForSelector("[data-state=invalid]");
      assert.equal((await page.$$("[aria-invalid=true]")).length,3);
      assert(await page.evaluate(() => [...document.querySelectorAll("[aria-invalid=true]")].every(el =>
        document.getElementById(el.getAttribute("aria-describedby"))?.textContent.trim()
      )));
      await visible();
      if(main) await shot(tag+"-errors");
      assert(await focus("#cv-fullName"));
      await page.type("#cv-fullName","Zoë Díaz");
      await page.type("#cv-email","alex+test@example.org");
      await page.type("#cv-company","Example Studio");
      const other = lang==="es"?"en":"es";
      await page.select("#cv-locale",other);
      await page.select("#cv-reason","PROFESSIONAL_COLLABORATION");
      await page.type("#cv-message","UX & UI #1");
      await page.waitForSelector("[data-state=valid]");
      assert(await page.evaluate(()=>window.drafts.length===0));
      await page.$eval(submit,el=>el.focus());
      await visible();
      if(main) await shot(tag+"-valid");
      assert(await page.evaluate(()=>!JSON.stringify([localStorage,sessionStorage,document.cookie]).includes("alex+test")));
      await key("Enter");
      await page.waitForSelector("[data-state=preparing]");
      assert(await page.evaluate(()=>window.drafts.length===1 && new URL(window.drafts[0]).searchParams.get("body").includes("alex+test@example.org")));
      await key("Enter");
      await page.waitForSelector("[data-state=error]");
      if(main) await audit(dialog);
      assert(await page.$eval("dialog[open] [role=status]", el => el.getBoundingClientRect().bottom <= innerHeight));
      await dismiss(hero);
      await open(hero,lang);
      assert(await page.evaluate(() => ["email","message","company","reason"].every(name =>
        document.getElementById("cv-" + name).value === ""
      )));
      await page.click(close);
      await page.waitForSelector(hero+":focus");
      assert(await page.evaluate(()=>!JSON.stringify([localStorage,sessionStorage,document.cookie]).includes("alex+test")));
      if(main) {
        if(small) {
          await page.focus(toggle);
          await key("Enter");
          await page.waitForSelector("#mobile-navigation:not([inert]) .nav-cv", {visible:true});
        }
        const link = (small ? ".mobile-menu" : ".nav-desktop-actions")+" .lang-switch a";
        await page.waitForSelector(link,{visible:true});
        await Promise.all([page.waitForNavigation(),page.click(link)]);
        assert.equal(new URL(page.url()).pathname,"/"+other);
      }
    }
    assert.deepEqual(unexpected,[]);
    await page.close();
  }
  await Promise.all(["es","en"].flatMap(lang => ["dark","light"].map(theme => testPortfolio(lang,theme))));
  const page = await browser.newPage();
  await page.setViewport({width:1440,height:900});
  await page.setRequestInterception(true);
  page.on("request", req=>req.url().startsWith(base+"/") ? req.continue() : req.abort());
  const key = k => page.keyboard.press(k);
  assert.equal(projects.size,10);
  for (const url of projects) {
    assert.equal((await page.goto(url)).status(),200);
    await page.waitForSelector("h1");
    {
      await page.waitForFunction(()=>Object.keys(document.querySelector("nav")).some(k=>k.startsWith("__reactProps")));
      await page.focus(".nav-desktop-actions .nav-cv");
      await key("Enter");
      await page.waitForSelector("#cv-fullName:focus");
      await key("Escape");
      await page.waitForSelector(".nav-desktop-actions .nav-cv:focus");
    }
  }

  console.log("OK");
} finally {
  server.kill();
  await browser?.close();
}
