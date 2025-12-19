import { Component, OnInit, OnDestroy } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import QRCode from 'qrcode';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-qr-estudiante',
  templateUrl: './qr-estudiante.page.html',
  styleUrls: ['./qr-estudiante.page.scss'],
})
export class QrEstudiantePage implements OnInit, OnDestroy {
  tokens: string[] = [
    '89430ff646f92a4af15c923930e2b9eaa175a07290412934beb7c8c77bb14517',
    'db797cb2cfe1b242dcc303091aa8a21e5150417cff7ebd3c8c0537285944f1cd',
    '41ffc4ba7a3cf26cd56ef6d20ff8d1c1505084097c981d4870857632960f6f15',
    '3284a9ff507f0aa9dee81cfcb68f04f01f3c42e42d851ebe7248e3c77e37fa41',
    'ca825a097f4eb8319eaa82ba00a83653277e38f6867d88db3e6aeaafbde04785',
    '6a7cd256924ef927eb6473753eeb57e3c1c0f272b4ad32a31dd8bd8e946b1152',
    '550c20c63403562950b6780b754cf0c173894ec404c1b8bc3d02e477e0dcf54e',
    'da60458dd298d0157860c9b3fa6509ad494cfe4732be02461ab9fe6084031d5b',
    'fc2779f529bb173d7ad135073c8ba979229ed3920920c08dfba55526c57a92a3',
  ];
  currentTokenIndex: number = 0;
  token: string = '';
  qrCodeDataUrl: string;
  countdown: number;
  interval: any;

  constructor(private navCtrl: NavController, private http: HttpClient, private route: ActivatedRoute) {}

  async ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['token']) {
        this.token = params['token'];
        this.updateQrCode(this.token);
      } else {
        this.updateToken();
      }
    });
    this.startCountdown();
  }

  ngOnDestroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  startCountdown() {
    this.countdown = 10;
    this.interval = setInterval(() => {
      this.countdown--;
      if (this.countdown === 0) {
        this.updateToken();
        this.countdown = 10;
      }
    }, 1000);
  }

  async updateToken() {
    this.token = this.tokens[this.currentTokenIndex];
    console.log(`Token actualizado a: ${this.token}`);
    this.updateQrCode(this.token);
    this.currentTokenIndex = (this.currentTokenIndex + 1) % this.tokens.length;
  }

  async updateQrCode(token: string) {
    try {
      this.qrCodeDataUrl = await this.generateQrCode(token);
    } catch (err) {
      console.error('Error al generar el código QR:', err);
    }
  }

  async generateQrCode(text: string): Promise<string> {
    try {
      return await QRCode.toDataURL(text);
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  volver() {
    this.navCtrl.back();
  }

  verificarToken() {
    const tokenData = { token: this.token };
    this.http.post('http://localhost:3000/verificarToken', tokenData).subscribe(
      (response: any) => {
        if (response.message === 'Token válido') {
          window.location.href = `ExamenGenerado.html?token=${this.token}`;
        } else {
          alert('Token no válido o expirado');
        }
      },
      (error) => {
        console.error('Error al verificar el token:', error);
        alert('Error al verificar el token');
      }
    );
  }
}
