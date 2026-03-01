import { ag } from "@fullcalendar/core/internal-common";
import { Ag } from "./ag.model";
import { Os } from "./os.model";

export class Server{
  public id: number;
  public sunucuAdi: string;
  public agIdNo: number;
  public sunucuIp: string;
  public sunucuOsId: number;
  public kullaniciAdi: string;
  public sifre: string;
  public uygulamaPath: string;
  public aciklama: string;
  public aktif: boolean;
  public agAdi: string;
  public osAdi: string
  public ag:Ag;
  public os:Os;
}
