let pagina: number = 0;

export function incrementarPagina(): number {
  pagina += 1;
  return pagina;
}

export function obtenerTotalPaginas(): number {
  return pagina;
}

export function reiniciarPaginas(): void {
  pagina = 0;
}
