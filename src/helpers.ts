export function bloquearNaoNumerico(e: React.KeyboardEvent<HTMLInputElement>) {
  const permitidas = [
    "Backspace",
    "Delete",
    "ArrowLeft",
    "ArrowRight",
    "Tab",
    "Home",
    "End",
    "Enter",
  ];
  if (permitidas.includes(e.key)) return;
  if (!/^[0-9]$/.test(e.key)) e.preventDefault();
}