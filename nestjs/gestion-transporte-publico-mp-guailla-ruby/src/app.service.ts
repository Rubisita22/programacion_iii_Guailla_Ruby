import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  inicio() { return { mensaje: 'API de Gestión de Transporte Público funcionando' }; }
  health() { return { estado: 'ok', proyecto: 'mp_guailla_ruby' }; }
}
