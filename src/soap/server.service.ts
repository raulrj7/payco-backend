import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import * as soap from 'soap';
import * as http from 'http';
import { SoapService } from './soap.service';

@Injectable()
export class SoapServerService implements OnModuleInit {
  private readonly logger = new Logger(SoapServerService.name);

  constructor(private readonly soapService: SoapService) {}

  async onModuleInit() {
    const wsdl = `
<definitions name="WalletService"
  xmlns="http://schemas.xmlsoap.org/wsdl/"
  xmlns:soap="http://schemas.xmlsoap.org/wsdl/soap/"
  xmlns:tns="http://payco.local/wallet"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  targetNamespace="http://payco.local/wallet">
  <types>
    <xsd:schema targetNamespace="http://payco.local/wallet">
      <xsd:element name="RegisterRequest">
        <xsd:complexType>
          <xsd:sequence>
            <xsd:element name="document" type="xsd:string"/>
            <xsd:element name="names" type="xsd:string"/>
            <xsd:element name="email" type="xsd:string"/>
            <xsd:element name="phone" type="xsd:string"/>
          </xsd:sequence>
        </xsd:complexType>
      </xsd:element>

      <xsd:element name="GenericResponse">
        <xsd:complexType>
          <xsd:sequence>
            <xsd:element name="success" type="xsd:boolean"/>
            <xsd:element name="cod_error" type="xsd:string"/>
            <xsd:element name="message_error" type="xsd:string"/>
            <xsd:element name="data" type="xsd:string" minOccurs="0"/>
          </xsd:sequence>
        </xsd:complexType>
      </xsd:element>

      <!-- Define otros elementos según necesites -->
    </xsd:schema>
  </types>

  <message name="RegisterRequest"><part name="parameters" element="tns:RegisterRequest"/></message>
  <message name="RegisterResponse"><part name="parameters" element="tns:GenericResponse"/></message>

  <!-- Se definen otras operaciones similarmente (omito por brevedad aquí) -->

  <portType name="WalletPort">
    <operation name="Register">
      <input message="tns:RegisterRequest"/>
      <output message="tns:RegisterResponse"/>
    </operation>
  </portType>

  <binding name="WalletBinding" type="tns:WalletPort">
    <soap:binding style="document" transport="http://schemas.xmlsoap.org/soap/http"/>
    <operation name="Register">
      <soap:operation soapAction="Register"/>
      <input><soap:body use="literal"/></input>
      <output><soap:body use="literal"/></output>
    </operation>
  </binding>

  <service name="WalletService">
    <port name="WalletPort" binding="tns:WalletBinding">
      <soap:address location="http://localhost:${process.env.SOAP_PORT || 3002}/wsdl"/>
    </port>
  </service>
</definitions>
`;

    const serviceDefinition = {
      WalletService: {
        WalletPort: {
          Register: async (args: any) => {
            const res = await this.soapService.registerClient(args);
            return res;
          },
          Recharge: async (args: any) => {
            const res = await this.soapService.recharge({ document: args.document, phone: args.phone, amount: Number(args.amount) });
            return res;
          },
          Buy: async (args: any) => {
            const res = await this.soapService.buy({ document: args.document, phone: args.phone, amount: Number(args.amount) });
            return res;
          },
          ConfirmPayment: async (args: any) => {
            const res = await this.soapService.confirmPayment({ sessionId: args.sessionId, token: args.token });

            return res;
          },
          GetBalance: async (args: any) => {
            const res = await this.soapService.getBalance({ document: args.document, phone: args.phone });
            return res;
          },
        },
      },
    };

    const server = http.createServer((req, res) => res.end('SOAP Server Running'));
    server.listen(Number(process.env.SOAP_PORT) || 3002, () => {
      this.logger.log(`SOAP Server running on http://localhost:${process.env.SOAP_PORT || 3002}/wsdl?wsdl`);
      soap.listen(server, '/wsdl', serviceDefinition, wsdl);
    });
  }
}
