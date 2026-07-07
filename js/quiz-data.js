// Quiz answer options for each letter page, extracted from the original
// per-letter HTML. Each entry lists the five choices in display order;
// the choice whose href points to the next letra*.html is the correct one.
const QUIZ_DATA = {
  A: [{ label: "A", href: "letraB.html" }, { label: "B", href: "Perdeu.html" }, { label: "C", href: "Perdeu.html" }, { label: "D", href: "Perdeu.html" }, { label: "E", href: "Perdeu.html" }],
  B: [{ label: "G", href: "Perdeu.html" }, { label: "C", href: "Perdeu.html" }, { label: "B", href: "letraC.html" }, { label: "K", href: "Perdeu.html" }, { label: "R", href: "Perdeu.html" }],
  C: [{ label: "P", href: "Perdeu.html" }, { label: "A", href: "Perdeu.html" }, { label: "W", href: "Perdeu.html" }, { label: "C", href: "letraD.html" }, { label: "Y", href: "Perdeu.html" }],
  D: [{ label: "M", href: "Perdeu.html" }, { label: "H", href: "Perdeu.html" }, { label: "X", href: "Perdeu.html" }, { label: "D", href: "letraE.html" }, { label: "E", href: "Perdeu.html" }],
  E: [{ label: "A", href: "Perdeu.html" }, { label: "E", href: "letraF.html" }, { label: "I", href: "Perdeu.html" }, { label: "O", href: "Perdeu.html" }, { label: "U", href: "Perdeu.html" }],
  F: [{ label: "A", href: "Perdeu.html" }, { label: "F", href: "letraG.html" }, { label: "G", href: "Perdeu.html" }, { label: "L", href: "Perdeu.html" }, { label: "K", href: "Perdeu.html" }],
  G: [{ label: "L", href: "Perdeu.html" }, { label: "R", href: "Perdeu.html" }, { label: "G", href: "letraH.html" }, { label: "Q", href: "Perdeu.html" }, { label: "J", href: "Perdeu.html" }],
  H: [{ label: "K", href: "Perdeu.html" }, { label: "A", href: "Perdeu.html" }, { label: "H", href: "letraI.html" }, { label: "W", href: "Perdeu.html" }, { label: "J", href: "Perdeu.html" }],
  I: [{ label: "Y", href: "Perdeu.html" }, { label: "L", href: "Perdeu.html" }, { label: "I", href: "letraJ.html" }, { label: "T", href: "Perdeu.html" }, { label: "J", href: "Perdeu.html" }],
  J: [{ label: "S", href: "Perdeu.html" }, { label: "A", href: "Perdeu.html" }, { label: "G", href: "Perdeu.html" }, { label: "J", href: "letraK.html" }, { label: "T", href: "Perdeu.html" }],
  K: [{ label: "Q", href: "Perdeu.html" }, { label: "Z", href: "Perdeu.html" }, { label: "K", href: "letraL.html" }, { label: "W", href: "Perdeu.html" }, { label: "X", href: "Perdeu.html" }],
  L: [{ label: "M", href: "Perdeu.html" }, { label: "E", href: "Perdeu.html" }, { label: "L", href: "letraM.html" }, { label: "N", href: "Perdeu.html" }, { label: "J", href: "Perdeu.html" }],
  M: [{ label: "N", href: "Perdeu.html" }, { label: "V", href: "Perdeu.html" }, { label: "M", href: "letraN.html" }, { label: "W", href: "Perdeu.html" }, { label: "Z", href: "Perdeu.html" }],
  N: [{ label: "Z", href: "Perdeu.html" }, { label: "M", href: "Perdeu.html" }, { label: "N", href: "letraO.html" }, { label: "W", href: "Perdeu.html" }, { label: "V", href: "Perdeu.html" }],
  O: [{ label: "B", href: "Perdeu.html" }, { label: "U", href: "Perdeu.html" }, { label: "O", href: "letraP.html" }, { label: "C", href: "Perdeu.html" }, { label: "Q", href: "Perdeu.html" }],
  P: [{ label: "B", href: "Perdeu.html" }, { label: "R", href: "Perdeu.html" }, { label: "P", href: "letraQ.html" }, { label: "D", href: "Perdeu.html" }, { label: "C", href: "Perdeu.html" }],
  Q: [{ label: "K", href: "Perdeu.html" }, { label: "E", href: "Perdeu.html" }, { label: "Q", href: "letraR.html" }, { label: "G", href: "Perdeu.html" }, { label: "J", href: "Perdeu.html" }],
  R: [{ label: "B", href: "Perdeu.html" }, { label: "P", href: "Perdeu.html" }, { label: "R", href: "letraS.html" }, { label: "D", href: "Perdeu.html" }, { label: "E", href: "Perdeu.html" }],
  S: [{ label: "C", href: "Perdeu.html" }, { label: "Z", href: "Perdeu.html" }, { label: "S", href: "letraT.html" }, { label: "F", href: "Perdeu.html" }, { label: "J", href: "Perdeu.html" }],
  T: [{ label: "K", href: "Perdeu.html" }, { label: "Q", href: "Perdeu.html" }, { label: "T", href: "letraU.html" }, { label: "Y", href: "Perdeu.html" }, { label: "I", href: "Perdeu.html" }],
  U: [{ label: "O", href: "Perdeu.html" }, { label: "W", href: "Perdeu.html" }, { label: "U", href: "letraV.html" }, { label: "V", href: "Perdeu.html" }, { label: "X", href: "Perdeu.html" }],
  V: [{ label: "W", href: "Perdeu.html" }, { label: "Z", href: "Perdeu.html" }, { label: "V", href: "letraW.html" }, { label: "X", href: "Perdeu.html" }, { label: "U", href: "Perdeu.html" }],
  W: [{ label: "V", href: "Perdeu.html" }, { label: "Y", href: "Perdeu.html" }, { label: "W", href: "letraX.html" }, { label: "K", href: "Perdeu.html" }, { label: "X", href: "Perdeu.html" }],
  X: [{ label: "C", href: "Perdeu.html" }, { label: "S", href: "Perdeu.html" }, { label: "X", href: "letraY.html" }, { label: "W", href: "Perdeu.html" }, { label: "J", href: "Perdeu.html" }],
  Y: [{ label: "T", href: "Perdeu.html" }, { label: "I", href: "Perdeu.html" }, { label: "Y", href: "letraZ.html" }, { label: "W", href: "Perdeu.html" }, { label: "L", href: "Perdeu.html" }],
  Z: [{ label: "H", href: "Perdeu.html" }, { label: "S", href: "Perdeu.html" }, { label: "Z", href: "Venceu.html" }, { label: "N", href: "Perdeu.html" }, { label: "M", href: "Perdeu.html" }],
};

if (typeof window !== "undefined") { window.QUIZ_DATA = QUIZ_DATA; }
