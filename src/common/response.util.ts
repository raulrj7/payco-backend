export function ok(data: any = null) {
  return { success: true, cod_error: '00', message_error: '', data };
}

export function fail(code: string, message: string, data: any = null) {
  return { success: false, cod_error: code, message_error: message, data };
}
