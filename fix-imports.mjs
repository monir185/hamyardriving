// اجرا در ریشه پروژه:  node fix-imports.mjs
import fs from "fs";
import path from "path";

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]
  );

const rules = [
  [/assets\/scss\/jalaliDatePicker\.scss/g, "assets/scss/vendor/jalaliDatePicker.scss"],
  [/assets\/scss\/(ProfilePage|exam|subject|dashboard|Results|WalletPage|SearchPage|about|SubscriptionPage)\.scss/g, "assets/scss/pages/$1.scss"],
  [/(["'])\.\/landing\.scss\1/g, '$1./Landing.scss$1'],
  [/url\((["'])\.\.\/fonts\/Vazir\.woff2\1\)/g, 'url("/fonts/Vazir.woff2")'],
];

for (const f of walk("src").filter((f) => /\.(jsx?|scss)$/.test(f))) {
  const old = fs.readFileSync(f, "utf8");
  let t = old;
  for (const [re, rep] of rules) t = t.replace(re, rep);
  if (t !== old) { fs.writeFileSync(f, t); console.log("fixed:", f); }
}
