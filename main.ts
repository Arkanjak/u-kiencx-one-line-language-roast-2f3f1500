const language = "JavaScript";
const roast =
  `${language}: where [] + [] is "" and [] + {} is "[object Object]", ` +
  `and the type system just shrugs and calls it a feature.`;
if (roast.length > 160) {
  throw new Error(`roast is ${roast.length} characters, over the 160 limit`);
}
console.log(roast);
