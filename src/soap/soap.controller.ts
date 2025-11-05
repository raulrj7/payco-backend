import { Controller, Post, Body } from '@nestjs/common';
import { SoapService } from './soap.service';
import { ApiTags, ApiOperation, ApiBody, ApiResponse } from '@nestjs/swagger';

@ApiTags('SOAP')
@Controller('soap')
export class SoapController {
  constructor(private readonly soapService: SoapService) {}

  @Post('register-client')
  @ApiOperation({ summary: 'Registrar un nuevo cliente' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        document: { type: 'string' },
        names: { type: 'string' },
        email: { type: 'string' },
        phone: { type: 'string' }
      },
      required: ['document','names','email','phone']
    }
  })
  @ApiResponse({ status: 200, description: 'Cliente registrado correctamente' })
  async registerClient(@Body() body: { document: string; names: string; email: string; phone: string }) {
    return this.soapService.registerClient(body);
  }

  @Post('recharge')
  @ApiOperation({ summary: 'Recargar saldo de un cliente' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        document: { type: 'string' },
        phone: { type: 'string' },
        amount: { type: 'number' }
      },
      required: ['document','phone','amount']
    }
  })
  @ApiResponse({ status: 200, description: 'Saldo recargado correctamente' })
  async recharge(@Body() body: { document: string; phone: string; amount: number }) {
    return this.soapService.recharge(body);
  }

  @Post('buy')
  @ApiOperation({ summary: 'Crear sesión de compra' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        document: { type: 'string' },
        phone: { type: 'string' },
        amount: { type: 'number' }
      },
      required: ['document','phone','amount']
    }
  })
  @ApiResponse({ status: 200, description: 'Token enviado al email del usuario' })
  async buy(@Body() body: { document: string; phone: string; amount: number }) {
    return this.soapService.buy(body);
  }

  @Post('confirm-payment')
  @ApiOperation({ summary: 'Confirmar pago usando sessionId y token' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        sessionId: { type: 'string' },
        token: { type: 'string' }
      },
      required: ['sessionId','token']
    }
  })
  @ApiResponse({ status: 200, description: 'Pago confirmado y saldo actualizado' })
  async confirmPayment(@Body() body: { sessionId: string; token: string }) {
    return this.soapService.confirmPayment(body);
  }

  @Post('get-balance')
  @ApiOperation({ summary: 'Obtener saldo de un cliente' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        document: { type: 'string' },
        phone: { type: 'string' }
      },
      required: ['document','phone']
    }
  })
  @ApiResponse({ status: 200, description: 'Saldo del cliente' })
  async getBalance(@Body() body: { document: string; phone: string }) {
    return this.soapService.getBalance(body);
  }
}
