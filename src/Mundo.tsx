import React, { useEffect, useMemo, useRef, useState } from "react";
import imagemCapital from './assets/CapitalReal.png';
import imagemRubius from './assets/Rubius.png';
import imagemPunhado from './assets/Punhado.png';
import imagemBolsa from './assets/Bolsa.png';
import imagemBauPequeno from './assets/BauPequeno.png';
import imagemBauSoberano from './assets/BauSoberano.png';
import imagemCapitalDucado from './assets/CapitalDucado.png';
import imagemMargraviado from './assets/Margraviado.png';
import imagemGrama from './assets/Grama.jpg';
import imagemTerra from './assets/Terra.jpg';
import imagemCanteiro from './assets/Canteiro.webp';
import moedaCobre from './assets/MoedaCobre.png';
import moedaPrata from './assets/MoedaPrata.png';
import moedaOuro from './assets/MoedaOuro.png';
import moedaDobrao from './assets/MoedaDobrao.png';
import imagemPrefeitura from './assets/Prefeitura.webp';
import imagemMercado from './assets/Mercado.webp';
import imagemEstabulo from './assets/Estabulo.webp';
import imagemMuralha from './assets/Muralha.webp';
import imagemBanco from './assets/Banco.webp';
import imagemMacieira from './assets/Macieira.webp';
import imagemQuartel from './assets/Quartel.webp';
import imagemTaverna from './assets/Taverna.webp';
import { PONTES, margens } from './Pontes';
import { SEGUNDO_CONTINENTE, REINOS_DO_SEGUNDO, MALTORIO, PONTA_NORTE, AVANCOS, entortarDivisa } from './SegundoContinente';
import { TERCEIRO_CONTINENTE } from './TerceiroContinente';
import { useSaldo } from './saldo';
import Mercado from './Mercado';
import Prefeitura from './Prefeitura';
import ArteDaColeta from './ArteDaColeta';
import { useViagem, mesmoLugar, OpcoesDeViagem, PainelDeColeta, CalculadoraDeDistancia, MarcadorDoViajante, caminhoDaRota, LinhaDaRota, AlcanceDoViajante, BandeiraDoDestino, type Lugar } from './sistemas/viagem';
import { RelogioDoJogo } from './sistemas/tempo';

export interface RegiaoInfo {
  id: string;
  nome: string;
  posicao: string;
  corBase: string;
}

type DucadoInfo = {
  nome: string;
  x: number;
  y: number;
  sx: number;
  sy: number;
  peso: number;
};

export const REGIOES_REINOS: RegiaoInfo[] = [
  { id: "ferrinte", nome: "Ferrinte", posicao: "Norte", corBase: "#8A4A42" },
  { id: "islav", nome: "Islav", posicao: "Oeste", corBase: "#4F6B4A" },
  { id: "fjordan", nome: "Fjordan", posicao: "Leste", corBase: "#A0855A" },
  { id: "maurisia", nome: "Maurísia", posicao: "Centro", corBase: "#45607A" },
  { id: "tyros", nome: "Tyros", posicao: "Sudeste", corBase: "#9A7B3F" },
];

const CONTORNO_RETO =
  "M 941.5,256.8 L 930.6,264.4 L 928.7,270.8 L 934.5,280.3 L 933.2,288.0 L 945.9,292.4 L 949.7,298.2 L 949.1,309.6 L 945.3,312.8 L 944.6,317.9 L 953.5,324.2 L 956.1,330.0 L 953.5,342.7 L 957.4,348.4 L 958.0,359.9 L 944.6,370.7 L 944.0,377.7 L 937.6,384.0 L 930.6,401.2 L 908.4,412.7 L 904.6,403.8 L 905.8,396.1 L 900.8,390.4 L 901.4,374.5 L 888.7,371.3 L 882.9,366.9 L 875.9,366.2 L 871.5,368.8 L 869.6,375.8 L 873.4,382.8 L 870.2,391.0 L 877.2,396.1 L 875.9,403.8 L 869.6,410.7 L 872.8,421.6 L 855.6,445.1 L 841.6,449.6 L 834.0,458.5 L 828.2,459.7 L 819.3,457.2 L 792.0,466.1 L 785.0,464.2 L 783.7,459.1 L 778.0,455.9 L 777.3,451.5 L 772.9,448.3 L 754.4,457.8 L 757.6,466.7 L 757.0,472.5 L 739.8,481.4 L 744.9,489.0 L 758.3,493.4 L 758.3,503.6 L 769.1,509.3 L 775.4,509.3 L 788.2,504.3 L 791.3,506.2 L 792.0,515.7 L 776.1,539.2 L 776.1,553.9 L 760.8,562.8 L 755.1,562.1 L 754.4,556.4 L 761.4,548.1 L 762.1,539.9 L 750.0,534.8 L 746.2,529.7 L 737.3,525.2 L 709.3,527.2 L 700.4,531.6 L 694.0,537.3 L 681.9,541.2 L 680.0,545.6 L 668.6,550.7 L 660.9,559.0 L 643.1,568.5 L 647.6,578.7 L 643.8,589.5 L 653.9,600.3 L 639.3,607.3 L 632.9,618.8 L 621.5,621.9 L 602.4,634.7 L 594.8,646.7 L 584.0,641.7 L 582.1,631.5 L 577.6,625.8 L 557.9,616.2 L 541.3,620.7 L 526.1,616.2 L 516.5,616.8 L 502.5,605.4 L 501.9,600.3 L 497.5,597.8 L 483.5,601.6 L 475.2,599.7 L 471.4,601.6 L 461.2,597.8 L 456.7,592.0 L 457.4,579.3 L 449.7,574.2 L 449.1,568.5 L 443.4,564.1 L 434.5,569.8 L 428.8,570.4 L 417.9,564.1 L 410.3,567.9 L 405.9,575.5 L 397.6,577.4 L 391.2,582.5 L 383.6,583.1 L 360.7,565.3 L 354.3,562.8 L 346.1,563.4 L 343.5,554.5 L 347.3,548.1 L 358.8,545.0 L 364.5,536.7 L 370.9,532.9 L 372.8,520.2 L 378.5,513.2 L 378.5,509.3 L 371.5,505.5 L 372.1,499.2 L 369.0,497.3 L 348.6,497.3 L 339.1,490.3 L 337.8,486.4 L 325.7,483.3 L 321.3,469.9 L 323.8,467.4 L 325.7,452.1 L 313.0,445.1 L 304.1,445.1 L 297.7,438.1 L 283.7,444.5 L 279.3,453.4 L 260.2,446.4 L 251.3,455.3 L 238.6,449.6 L 229.0,450.8 L 229.0,464.8 L 220.7,476.3 L 221.4,483.9 L 225.8,489.0 L 222.0,498.5 L 204.8,501.7 L 200.4,506.8 L 197.8,515.7 L 188.3,519.5 L 183.2,530.3 L 180.0,532.2 L 177.5,531.0 L 174.9,522.7 L 162.9,513.2 L 161.0,502.3 L 155.2,496.6 L 152.0,487.7 L 139.3,482.0 L 128.5,466.7 L 123.4,466.7 L 115.2,475.0 L 103.7,474.4 L 88.4,485.8 L 73.2,478.2 L 67.4,469.3 L 53.5,466.7 L 52.2,462.3 L 57.3,448.3 L 64.9,437.5 L 67.4,422.2 L 64.9,413.9 L 66.8,400.6 L 62.4,389.1 L 49.6,375.8 L 43.3,372.6 L 42.0,362.4 L 49.0,354.8 L 50.3,347.1 L 59.2,336.3 L 60.4,326.1 L 65.5,317.9 L 62.4,304.5 L 74.4,286.7 L 73.2,278.4 L 77.0,272.1 L 89.7,265.7 L 92.9,258.7 L 111.3,253.0 L 108.8,246.6 L 99.9,244.7 L 98.6,237.1 L 93.5,234.5 L 92.3,229.5 L 101.8,221.8 L 106.2,208.5 L 112.0,205.3 L 117.7,211.6 L 119.6,223.7 L 116.4,227.5 L 117.1,233.3 L 124.1,237.7 L 126.6,246.6 L 150.8,257.4 L 159.0,254.3 L 161.6,244.1 L 170.5,237.1 L 167.3,232.6 L 168.6,229.5 L 177.5,227.5 L 181.3,223.1 L 178.8,216.1 L 172.4,212.3 L 173.0,205.9 L 166.7,198.3 L 168.6,187.5 L 174.9,179.2 L 183.2,176.7 L 188.9,171.6 L 192.1,160.1 L 198.5,152.5 L 215.7,146.1 L 224.6,137.9 L 223.9,123.2 L 236.0,115.0 L 242.4,101.0 L 238.6,94.6 L 229.0,90.1 L 227.1,86.3 L 232.8,80.6 L 240.5,82.5 L 245.6,80.0 L 250.6,73.6 L 261.5,75.5 L 276.7,71.1 L 285.0,84.4 L 294.5,87.0 L 297.7,90.8 L 304.7,92.1 L 323.2,102.2 L 343.5,95.9 L 352.4,99.1 L 363.2,93.3 L 379.1,98.4 L 384.9,104.1 L 385.5,110.5 L 391.2,115.0 L 398.2,111.1 L 399.5,106.7 L 403.9,104.1 L 410.9,106.1 L 410.9,109.9 L 414.8,114.3 L 427.5,116.9 L 442.1,111.1 L 446.6,105.4 L 447.2,99.1 L 453.6,93.3 L 472.6,89.5 L 477.1,83.8 L 499.4,75.5 L 503.2,66.0 L 509.5,59.0 L 523.5,54.5 L 536.3,61.5 L 552.8,53.3 L 555.3,55.8 L 554.7,63.4 L 560.4,66.0 L 561.1,76.8 L 564.9,79.3 L 578.2,71.1 L 590.3,71.7 L 591.6,82.5 L 596.1,86.3 L 593.5,95.9 L 604.3,99.1 L 612.6,95.2 L 622.8,94.6 L 633.6,99.1 L 643.1,95.2 L 658.4,102.2 L 661.6,101.6 L 669.8,108.0 L 675.6,108.6 L 676.2,117.5 L 673.0,121.3 L 673.0,126.4 L 680.0,133.4 L 679.4,144.9 L 705.5,161.4 L 714.4,158.2 L 722.0,159.5 L 732.2,155.0 L 739.8,147.4 L 746.2,147.4 L 763.4,153.8 L 767.8,164.6 L 779.9,179.2 L 779.3,191.3 L 792.6,196.4 L 798.3,203.4 L 798.3,207.8 L 794.5,212.9 L 781.8,216.1 L 777.3,225.6 L 766.5,229.5 L 771.6,235.8 L 772.3,241.5 L 776.1,243.5 L 784.3,240.3 L 793.2,240.9 L 804.7,235.2 L 808.5,237.1 L 810.4,243.5 L 822.5,247.3 L 823.8,252.4 L 827.6,254.9 L 846.7,248.5 L 858.1,250.4 L 874.7,244.1 L 880.4,246.0 L 886.1,244.1 L 909.7,250.4 L 918.6,247.3 L 927.5,248.5 L 937.6,242.8 L 941.5,251.1 L 941.5,256.8 Z";

const CAMINHOS_REGIOES: Record<string, string> = {
  ferrinte:
    "M 224.6,137.9 L 223.9,123.2 L 236.0,115.0 L 242.4,101.0 L 238.6,94.6 L 229.0,90.1 L 227.1,86.3 L 232.8,80.6 L 240.5,82.5 L 245.6,80.0 L 250.6,73.6 L 261.5,75.5 L 276.7,71.1 L 285.0,84.4 L 294.5,87.0 L 297.7,90.8 L 304.7,92.1 L 323.2,102.2 L 343.5,95.9 L 352.4,99.1 L 363.2,93.3 L 379.1,98.4 L 384.9,104.1 L 385.5,110.5 L 391.2,115.0 L 398.2,111.1 L 399.5,106.7 L 403.9,104.1 L 410.9,106.1 L 410.9,109.9 L 414.8,114.3 L 427.5,116.9 L 442.1,111.1 L 446.6,105.4 L 447.2,99.1 L 453.6,93.3 L 472.6,89.5 L 477.1,83.8 L 499.4,75.5 L 503.2,66.0 L 509.5,59.0 L 523.5,54.5 L 536.3,61.5 L 552.8,53.3 L 555.3,55.8 L 554.7,63.4 L 560.4,66.0 L 561.1,76.8 L 564.9,79.3 L 578.2,71.1 L 590.3,71.7 L 591.6,82.5 L 596.1,86.3 L 593.5,95.9 L 604.3,99.1 L 612.6,95.2 L 622.8,94.6 L 633.6,99.1 L 643.1,95.2 L 658.4,102.2 L 661.6,101.6 L 669.8,108.0 L 675.6,108.6 L 676.2,117.5 L 673.0,121.3 L 673.0,126.4 L 680.0,133.4 L 679.4,144.9 L 705.5,161.4 L 714.4,158.2 L 722.0,159.5 L 732.2,155.0 L 739.8,147.4 L 746.2,147.4 L 763.4,153.8 L 767.8,164.6 L 779.9,179.2 L 779.3,191.3 L 725.5,210.2 L 667.9,212.6 L 614.6,233.5 L 558.8,243.6 L 511.7,255.5 L 462.7,253.5 L 416.7,272.3 L 366.9,265.3 L 320.0,278.2 L 292.8,245.3 L 276.4,205.2 L 242.6,176.9 Z",
  islav:
    "M 348.6,497.3 L 339.1,490.3 L 337.8,486.4 L 325.7,483.3 L 321.3,469.9 L 323.8,467.4 L 325.7,452.1 L 313.0,445.1 L 304.1,445.1 L 297.7,438.1 L 283.7,444.5 L 279.3,453.4 L 260.2,446.4 L 251.3,455.3 L 238.6,449.6 L 229.0,450.8 L 229.0,464.8 L 220.7,476.3 L 221.4,483.9 L 225.8,489.0 L 222.0,498.5 L 204.8,501.7 L 200.4,506.8 L 197.8,515.7 L 188.3,519.5 L 183.2,530.3 L 180.0,532.2 L 177.5,531.0 L 174.9,522.7 L 162.9,513.2 L 161.0,502.3 L 155.2,496.6 L 152.0,487.7 L 139.3,482.0 L 128.5,466.7 L 123.4,466.7 L 115.2,475.0 L 103.7,474.4 L 88.4,485.8 L 73.2,478.2 L 67.4,469.3 L 53.5,466.7 L 52.2,462.3 L 57.3,448.3 L 64.9,437.5 L 67.4,422.2 L 64.9,413.9 L 66.8,400.6 L 62.4,389.1 L 49.6,375.8 L 43.3,372.6 L 42.0,362.4 L 49.0,354.8 L 50.3,347.1 L 59.2,336.3 L 60.4,326.1 L 65.5,317.9 L 62.4,304.5 L 74.4,286.7 L 73.2,278.4 L 77.0,272.1 L 89.7,265.7 L 92.9,258.7 L 111.3,253.0 L 108.8,246.6 L 99.9,244.7 L 98.6,237.1 L 93.5,234.5 L 92.3,229.5 L 101.8,221.8 L 106.2,208.5 L 112.0,205.3 L 117.7,211.6 L 119.6,223.7 L 116.4,227.5 L 117.1,233.3 L 124.1,237.7 L 126.6,246.6 L 150.8,257.4 L 159.0,254.3 L 161.6,244.1 L 170.5,237.1 L 167.3,232.6 L 168.6,229.5 L 177.5,227.5 L 181.3,223.1 L 178.8,216.1 L 172.4,212.3 L 173.0,205.9 L 166.7,198.3 L 168.6,187.5 L 174.9,179.2 L 183.2,176.7 L 188.9,171.6 L 192.1,160.1 L 198.5,152.5 L 215.7,146.1 L 224.6,137.9 L 242.6,176.9 L 276.4,205.2 L 292.8,245.3 L 320.0,278.2 L 320.4,322.1 L 334.8,364.3 L 329.3,409.0 L 347.6,450.8 L 347.0,494.8 Z",
  fjordan:
    "M 779.3,191.3 L 792.6,196.4 L 798.3,203.4 L 798.3,207.8 L 794.5,212.9 L 781.8,216.1 L 777.3,225.6 L 766.5,229.5 L 771.6,235.8 L 772.3,241.5 L 776.1,243.5 L 784.3,240.3 L 793.2,240.9 L 804.7,235.2 L 808.5,237.1 L 810.4,243.5 L 822.5,247.3 L 823.8,252.4 L 827.6,254.9 L 846.7,248.5 L 858.1,250.4 L 874.7,244.1 L 880.4,246.0 L 886.1,244.1 L 909.7,250.4 L 918.6,247.3 L 927.5,248.5 L 937.6,242.8 L 941.5,251.1 L 941.5,256.8 L 930.6,264.4 L 928.7,270.8 L 934.5,280.3 L 933.2,288.0 L 945.9,292.4 L 949.7,298.2 L 949.1,309.6 L 945.3,312.8 L 944.6,317.9 L 953.5,324.2 L 956.1,330.0 L 953.5,342.7 L 957.4,348.4 L 958.0,359.9 L 944.6,370.7 L 944.0,377.7 L 937.6,384.0 L 930.6,401.2 L 908.4,412.7 L 904.6,403.8 L 905.8,396.1 L 900.8,390.4 L 901.4,374.5 L 888.7,371.3 L 882.9,366.9 L 875.9,366.2 L 871.5,368.8 L 869.6,375.8 L 873.4,382.8 L 870.2,391.0 L 877.2,396.1 L 875.9,403.8 L 869.6,410.7 L 872.8,421.6 L 855.6,445.1 L 841.6,449.6 L 834.0,458.5 L 828.2,459.7 L 819.3,457.2 L 792.0,466.1 L 785.0,464.2 L 783.7,459.1 L 778.0,455.9 L 777.3,451.5 L 772.9,448.3 L 754.4,457.8 L 757.6,466.7 L 757.0,472.5 L 739.8,481.4 L 744.9,489.0 L 758.3,493.4 L 758.3,503.6 L 769.1,509.3 L 775.4,509.3 L 748.9,484.8 L 713.7,473.6 L 688.8,446.5 L 656.3,431.1 L 639.4,392.2 L 612.0,358.9 L 602.2,316.3 L 572.1,284.4 L 558.8,243.6 L 614.6,233.5 L 667.9,212.6 L 725.5,210.2 Z",
  maurisia:
    "M 320.0,278.2 L 366.9,265.3 L 416.7,272.3 L 462.7,253.5 L 511.7,255.5 L 558.8,243.6 L 572.1,284.4 L 602.2,316.3 L 612.0,358.9 L 639.4,392.2 L 656.3,431.1 L 595.4,448.7 L 531.2,449.7 L 471.9,475.2 L 408.0,478.2 L 347.0,494.8 L 347.6,450.8 L 329.3,409.0 L 334.8,364.3 L 320.4,322.1 Z",
  tyros:
    "M 775.4,509.3 L 788.2,504.3 L 791.3,506.2 L 792.0,515.7 L 776.1,539.2 L 776.1,553.9 L 760.8,562.8 L 755.1,562.1 L 754.4,556.4 L 761.4,548.1 L 762.1,539.9 L 750.0,534.8 L 746.2,529.7 L 737.3,525.2 L 709.3,527.2 L 700.4,531.6 L 694.0,537.3 L 681.9,541.2 L 680.0,545.6 L 668.6,550.7 L 660.9,559.0 L 643.1,568.5 L 647.6,578.7 L 643.8,589.5 L 653.9,600.3 L 639.3,607.3 L 632.9,618.8 L 621.5,621.9 L 602.4,634.7 L 594.8,646.7 L 584.0,641.7 L 582.1,631.5 L 577.6,625.8 L 557.9,616.2 L 541.3,620.7 L 526.1,616.2 L 516.5,616.8 L 502.5,605.4 L 501.9,600.3 L 497.5,597.8 L 483.5,601.6 L 475.2,599.7 L 471.4,601.6 L 461.2,597.8 L 456.7,592.0 L 457.4,579.3 L 449.7,574.2 L 449.1,568.5 L 443.4,564.1 L 434.5,569.8 L 428.8,570.4 L 417.9,564.1 L 410.3,567.9 L 405.9,575.5 L 397.6,577.4 L 391.2,582.5 L 383.6,583.1 L 360.7,565.3 L 354.3,562.8 L 346.1,563.4 L 343.5,554.5 L 347.3,548.1 L 358.8,545.0 L 364.5,536.7 L 370.9,532.9 L 372.8,520.2 L 378.5,513.2 L 378.5,509.3 L 371.5,505.5 L 372.1,499.2 L 369.0,497.3 L 348.6,497.3 L 347.0,494.8 L 408.0,478.2 L 471.9,475.2 L 531.2,449.7 L 595.4,448.7 L 656.3,431.1 L 688.8,446.5 L 713.7,473.6 L 748.9,484.8 Z",
};

const FRONTEIRAS_RETAS = [
  "M 224.6,137.9 L 242.6,176.9 L 276.4,205.2 L 292.8,245.3 L 320.0,278.2",
  "M 779.3,191.3 L 725.5,210.2 L 667.9,212.6 L 614.6,233.5 L 558.8,243.6",
  "M 775.4,509.3 L 748.9,484.8 L 713.7,473.6 L 688.8,446.5 L 656.3,431.1",
  "M 348.6,497.3 L 347.0,494.8",
  "M 320.0,278.2 L 366.9,265.3 L 416.7,272.3 L 462.7,253.5 L 511.7,255.5 L 558.8,243.6",
  "M 558.8,243.6 L 572.1,284.4 L 602.2,316.3 L 612.0,358.9 L 639.4,392.2 L 656.3,431.1",
  "M 656.3,431.1 L 595.4,448.7 L 531.2,449.7 L 471.9,475.2 L 408.0,478.2 L 347.0,494.8",
  "M 347.0,494.8 L 347.6,450.8 L 329.3,409.0 L 334.8,364.3 L 320.4,322.1 L 320.0,278.2",
];
// Estica a costa sul de Mir (Tyros). Vale para o litoral e as divisas, que continuam encaixados.
function esticarCostaSul([x, y]: [number, number]): [number, number] {
  const entre = (v: number) => Math.max(0, Math.min(1, v));
  const largura = Math.min(entre((x - 330) / 90), entre((830 - x) / 70));
  return [x, y + 45 * largura * entre((y - 480) / 70)];
}

function ondularCaminho(d: string) {
  const fechado = d.trim().endsWith("Z");
  const pontos = (d.match(/[\d.]+,[\d.]+/g) ?? []).map((par) => par.split(",").map(Number) as [number, number]).map(esticarCostaSul);
  const curvos = ondular(pontos);
  // linha aberta: não desenhar o trecho de volta ao início
  if (!fechado) {
    const fim = pontos[pontos.length - 1];
    const volta = Math.max(1, Math.ceil(Math.hypot(pontos[0][0] - fim[0], pontos[0][1] - fim[1]) / 4));
    curvos.splice(curvos.length - volta + 1);
  }
  return "M " + curvos.map((p) => p.join(",")).join(" L ") + (fechado ? " Z" : "");
}

Object.keys(CAMINHOS_REGIOES).forEach((id) => {
  CAMINHOS_REGIOES[id] = ondularCaminho(CAMINHOS_REGIOES[id]);
});
const FRONTEIRAS_INTERNAS = FRONTEIRAS_RETAS.map(ondularCaminho);
const CONTORNO_EXTERNO = ondularCaminho(CONTORNO_RETO);

const LABELS_REGIOES: Record<string, [number, number]> = {
  ferrinte: [490, 155],
  islav: [155, 365],
  maurisia: [485, 375],
  fjordan: [762, 330],
  tyros: [565, 540],
};

const DUCADOS: Record<string, DucadoInfo[]> = {
  maurisia: [
    { nome: "Basília", x: 384, y: 328, sx: 383.5, sy: 328.0, peso: 59 },
    { nome: "Calcedônia", x: 515, y: 306, sx: 515.0, sy: 306.0, peso: 744 },
    { nome: "Catafracta", x: 414, y: 433, sx: 414.0, sy: 433.2, peso: -666 },
    { nome: "Náuplia", x: 566, y: 402, sx: 566.5, sy: 401.8, peso: -137 },
  ],
  ferrinte: [
    { nome: "Koraxia", x: 527, y: 144, sx: 526.7, sy: 143.5, peso: -1085 },
    { nome: "Valéria", x: 304, y: 154, sx: 303.6, sy: 153.7, peso: 11 },
    { nome: "Swain", x: 411, y: 206, sx: 411.2, sy: 206.1, peso: -391 },
    { nome: "Karossa", x: 651, y: 172, sx: 651.3, sy: 171.6, peso: 1465 },
  ],
  tyros: [
    { nome: "Caldria", x: 426, y: 533, sx: 426.4, sy: 533.3, peso: -1008 },
    { nome: "Varyon", x: 549, y: 493, sx: 548.7, sy: 493.3, peso: 1247 },
    { nome: "Alkasia", x: 577, y: 612, sx: 578.8, sy: 582.1, peso: 502 },
    { nome: "Tarhunt", x: 691, y: 499, sx: 690.8, sy: 499.3, peso: -741 },
  ],
  islav: [
    { nome: "Moravia", x: 232, y: 242, sx: 232.5, sy: 242.4, peso: -492 },
    { nome: "Bórgam", x: 152, y: 442, sx: 152.0, sy: 442.1, peso: -26 },
    { nome: "Branislav", x: 278, y: 383, sx: 278.3, sy: 383.3, peso: -460 },
    { nome: "Falken", x: 119, y: 321, sx: 119.5, sy: 320.7, peso: 978 },
  ],
  fjordan: [
    { nome: "Nordheim", x: 760, y: 273, sx: 759.7, sy: 273.4, peso: 2089 },
    { nome: "Elfeheim", x: 887, y: 330, sx: 886.7, sy: 330.0, peso: -886 },
    { nome: "Sigruna", x: 644, y: 306, sx: 644.4, sy: 305.6, peso: 354 },
    { nome: "Ravenshire", x: 757, y: 415, sx: 757.4, sy: 415.0, peso: -1557 },
  ],
};

// A capital de cada região é um território próprio, separado dos ducados
const CAPITAIS: Record<string, { x: number; y: number }> = {
  maurisia: { x: 470, y: 367 },
  ferrinte: { x: 473, y: 169 },
  tyros: { x: 563, y: 548 },
  islav: { x: 196, y: 347 },
  fjordan: { x: 762, y: 331 },
};

// [x, y, tamanho] de cada pico, do fundo para a frente
const MONTANHAS: [number, number, number][] = [
  [522, 98, 0.6],
  [577, 110, 0.52],
  [522, 116, 0.93],
  [279, 118, 0.48],
  [616, 121, 0.59],
  [301, 123, 0.6],
  [543, 123, 1.31],
  [264, 124, 0.46],
  [320, 124, 0.69],
  [568, 128, 1.28],
  [578, 131, 0.89],
  [291, 133, 1.0],
  [601, 134, 0.85],
  [419, 135, 1.19],
  [247, 139, 0.73],
  [666, 139, 0.71],
  [327, 140, 1.03],
  [308, 141, 1.13],
  [395, 141, 1.32],
  [642, 141, 1.05],
  [348, 143, 1.29],
  [567, 143, 0.66],
  [554, 144, 0.47],
  [624, 144, 1.33],
  [278, 145, 0.87],
  [381, 145, 1.26],
  [366, 147, 0.93],
  [684, 147, 0.48],
  [231, 149, 0.46],
  [655, 151, 0.93],
  [420, 152, 0.54],
  [676, 156, 1.16],
  [601, 157, 0.61],
  [259, 158, 1.26],
  [403, 159, 0.66],
  [214, 162, 0.57],
  [641, 162, 0.48],
  [240, 165, 1.3],
  [385, 166, 0.66],
  [347, 167, 0.54],
  [366, 171, 0.58],
  [690, 171, 1.03],
  [666, 173, 0.63],
  [705, 178, 0.92],
  [220, 183, 1.01],
  [711, 193, 0.67],
];




// Entorta as linhas. O desvio depende só da posição, então dois vizinhos
// continuam com exatamente a mesma fronteira.
function ondular(pontos: [number, number][]): [number, number][] {
  return pontos.flatMap((a, i) => {
    const b = pontos[(i + 1) % pontos.length];
    const partes = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4));
    return Array.from({ length: partes }, (_, j): [number, number] => {
      const x = a[0] + ((b[0] - a[0]) * j) / partes;
      const y = a[1] + ((b[1] - a[1]) * j) / partes;
      return [
        x + 6 * Math.sin(y / 15) + 2.5 * Math.sin(y / 6),
        y + 6 * Math.sin(x / 17) + 2.5 * Math.sin(x / 7),
      ];
    });
  });
}

// Área de cada ducado: parte da região mais próxima do nome dele.
// Assim as divisas são sempre compartilhadas, sem buracos nem sobreposição.
function areaDoDucado(
  ducado: DucadoInfo,
  vizinhos: DucadoInfo[],
  caixa: [number, number][] = [[0, 0], [1000, 0], [1000, 700], [0, 700]]
) {
  let pontos: [number, number][] = caixa;
  for (const outro of vizinhos) {
    if (outro.nome === ducado.nome) continue;
    const dx = outro.sx - ducado.sx;
    const dy = outro.sy - ducado.sy;
    const limite =
      (outro.sx ** 2 + outro.sy ** 2 - ducado.sx ** 2 - ducado.sy ** 2 - outro.peso + ducado.peso) / 2;
    const lado = ([x, y]: [number, number]) => x * dx + y * dy - limite;
    const novos: [number, number][] = [];
    pontos.forEach((a, i) => {
      const b = pontos[(i + 1) % pontos.length];
      const la = lado(a);
      const lb = lado(b);
      if (la <= 0) novos.push(a);
      if (la * lb < 0) {
        const t = la / (la - lb);
        novos.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    });
    pontos = novos;
  }
  return ondular(pontos).map((ponto) => ponto.join(",")).join(" ");
}

// Novos continentes, nas mesmas coordenadas do mapa (x cresce para leste, y para o sul)
function costa(c: {
  x: number; y: number; rx: number; ry: number; fase: number;
  ajustarLitoral?: (p: [number, number]) => [number, number];
}) {
  const pontos = Array.from({ length: 90 }, (_, i): [number, number] => {
    const a = (i / 90) * Math.PI * 2;
    const r = 1 + 0.11 * Math.sin(3 * a + c.fase) + 0.07 * Math.sin(7 * a + 2 * c.fase) + 0.03 * Math.sin(17 * a);
    return [c.x + c.rx * r * Math.cos(a), c.y + c.ry * r * Math.sin(a)];
  });
  const curvos = ondular(pontos).map((p) => (c.ajustarLitoral ? c.ajustarLitoral(p) : p));
  return "M " + curvos.map((p) => p.join(",")).join(" L ") + " Z";
}

// Norte do Astral: litoral arredondado e recortado, no lugar do corte reto
function litoralNorteDoAstral([x, y]: [number, number]): [number, number] {
  const limite = -430;
  if (y >= limite) return [x, y];
  const excesso = limite - y;
  const forca = Math.min(1, excesso / 45); // entra aos poucos, sem degrau
  const recorte = 18 * Math.sin(x / 47) + 9 * Math.sin(x / 19 + 1) + 4 * Math.sin(x / 8);
  return [x, limite - 120 * Math.tanh(excesso / 150) + recorte * forca];
}

const OUTROS_CONTINENTES = [{ ...SEGUNDO_CONTINENTE, ajustarLitoral: litoralNorteDoAstral }, TERCEIRO_CONTINENTE].map((c) => ({ ...c, d: costa(c) }));

const PONTES_DESENHADAS = PONTES.map((ponte) => {
  const [a, b] = margens(ponte);
  const linha = (p: [number, number][]) => p.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" L ");
  return { nome: ponte.nome, area: `M ${linha(a)} L ${linha([...b].reverse())} Z`, bordas: `M ${linha(a)} M ${linha(b)}` };
});

// Raio do litoral do Continente Astral em cada direção (1 = elipse perfeita), igual ao de costa()
const litoralAstral = (a: number) =>
  1 + 0.11 * Math.sin(3 * a + SEGUNDO_CONTINENTE.fase) + 0.07 * Math.sin(7 * a + 2 * SEGUNDO_CONTINENTE.fase) + 0.03 * Math.sin(17 * a);

// Quem é o dono de um ponto do Continente Astral (coordenadas relativas ao centro)
function donoAstral(x: number, y: number): string {
  const forca = (nome: string) => {
    const r = REINOS_DO_SEGUNDO.find((item) => item.nome === nome)!;
    return (x - r.sx) ** 2 + (y - r.sy) ** 2 - r.peso;
  };
  let dono = REINOS_DO_SEGUNDO.reduce((melhor, r) => (forca(r.nome) < forca(melhor) ? r.nome : melhor), REINOS_DO_SEGUNDO[0].nome);
  for (const { para, de, avanco, limite } of AVANCOS) {
    const [a, b, c] = limite;
    if (dono === de && a * x + b * y <= c && forca(para) - avanco <= forca(de)) dono = para;
  }
  if (dono === PONTA_NORTE.de) {
    const linha = PONTA_NORTE.linha;
    let limite = x < linha[0][0] ? linha[0][1] : linha[linha.length - 1][1];
    for (let i = 1; i < linha.length; i++) {
      const [x0, y0] = linha[i - 1];
      const [x1, y1] = linha[i];
      if (x >= x0 && x <= x1) limite = y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
    if (y < limite) dono = PONTA_NORTE.para;
  }
  if (MALTORIO.cortes.some(({ de, corte }) => dono === de && x - y < corte)) dono = MALTORIO.nome;
  return dono;
}

// Reinos divididos: a capital no centro e quatro ducados ao redor.
// angulo: direção de cada um a partir da capital (0 = leste, 90 = sul)
const REINOS_DIVIDIDOS = [
  {
    reino: "Maltório",
    capital: "Capital Thoria",
    desvio: "centro",
    // distancia: quanto o território fica afastado da capital
    estados: [
      { nome: "Margrave de Belmare", angulo: -90 }, // norte
      { nome: "Margrave de Felseneck", angulo: 0, distancia: 0.55 }, // leste de Thoria
      { nome: "Ducado de Kressen", angulo: 0, distancia: 1.5 }, // extremo leste
      { nome: "Margrave de Radsteinn", angulo: 180, distancia: 0.55 }, // oeste de Thoria
      { nome: "Ducado de Lerona", angulo: 180, distancia: 1.5 }, // extremo oeste
    ],
  },
  {
    reino: "Alstramund",
    capital: "Capital Althorn",
    desvio: "centro",
    estados: [
      { nome: "Ducado Saint-Var", angulo: 30, parte: 0.8 }, // leste
      { nome: "Ducado de Valenciard", angulo: -70, parte: 1.4 }, // extremo norte
      { nome: "Ducado de Cendres", angulo: 90 }, // sul
      { nome: "Ducado de Nordeaux", angulo: -10, parte: 0.85 }, // sudeste de Valenciard
      { nome: "Margrave de Verenne", angulo: 180 }, // oeste
    ],
  },
  {
    reino: "Anis",
    capital: "Capital Anisto",
    desvio: "oeste",
    estados: [
      { nome: "Margrave de Lawrence", angulo: 15 },
      { nome: "Ducado Marvin", angulo: -75 },
      { nome: "Margrave de Valentino", angulo: 180 },
      { nome: "Ducado Corvinus", angulo: 90 },
    ],
  },
  {
    reino: "Lunaris",
    capital: "Capital Lunavel",
    desvio: "costa",
    estados: [
      { nome: "Ducado Kaldor", angulo: 0 },
      { nome: "Ducado Valnaheim", angulo: -90 },
      { nome: "Ducado Skjoldheim", angulo: 180, parte: 1.5 },
      { nome: "Margrave de Skadi", angulo: 90, parte: 0.65 },
    ],
  },
];

const tituloDe = (nome: string) => REINOS_DO_SEGUNDO.find((r) => r.nome === nome)?.titulo ?? `Reino de ${nome}`;

// Monta os territórios e as divisas numa grade, calculada uma única vez
function montarAstral() {
  const PASSO = 8;
  const COLUNAS = 184;
  const LINHAS = 132;
  const px = (i: number) => -736 + i * PASSO;
  const py = (j: number) => -528 + j * PASSO;
  const ponto = (x: number, y: number) => {
    const [dx, dy] = entortarDivisa([x, y]);
    return `${(dx + SEGUNDO_CONTINENTE.x).toFixed(1)},${(dy + SEGUNDO_CONTINENTE.y).toFixed(1)}`;
  };
  const grade = Array.from({ length: LINHAS }, (_, j) =>
    Array.from({ length: COLUNAS }, (_, i) => {
      const x = px(i);
      const y = py(j);
      const dentro = (x / SEGUNDO_CONTINENTE.rx) ** 2 + (y / SEGUNDO_CONTINENTE.ry) ** 2 < 1.7;
      return dentro ? donoAstral(x, y) : "";
    })
  );
  const areas: Record<string, string> = {};
  grade.forEach((linha, j) => {
    let inicio = 0;
    for (let i = 1; i <= COLUNAS; i++) {
      if (i < COLUNAS && linha[i] === linha[inicio]) continue;
      if (linha[inicio]) {
        const xs: number[] = [];
        for (let x = px(inicio) - PASSO / 2; x < px(i) - PASSO / 2; x += PASSO * 2) xs.push(x);
        xs.push(px(i) - PASSO / 2);
        const cima = xs.map((x) => ponto(x, py(j) - PASSO / 2));
        const baixo = [...xs].reverse().map((x) => ponto(x, py(j) + PASSO / 2));
        areas[linha[inicio]] = (areas[linha[inicio]] ?? "") + `M ${[...cima, ...baixo].join(" L ")} Z `;
      }
      inicio = i;
    }
  });
  let divisas = "";
  for (let j = 0; j < LINHAS - 1; j++) {
    for (let i = 0; i < COLUNAS - 1; i++) {
      const a = grade[j][i];
      const b = grade[j][i + 1];
      const c = grade[j + 1][i + 1];
      const d = grade[j + 1][i];
      if (a === b && b === c && c === d) continue;
      const x = px(i);
      const y = py(j);
      const cortes: [number, number][] = [];
      if (a !== b) cortes.push([x + PASSO / 2, y]);
      if (b !== c) cortes.push([x + PASSO, y + PASSO / 2]);
      if (c !== d) cortes.push([x + PASSO / 2, y + PASSO]);
      if (d !== a) cortes.push([x, y + PASSO / 2]);
      const pares =
        cortes.length === 2 ? [cortes] : cortes.map((p) => [p, [x + PASSO / 2, y + PASSO / 2] as [number, number]]);
      pares.forEach(([p, q]) => (divisas += `M ${ponto(...p)} L ${ponto(...q)} `));
    }
  }
  const paises = [...REINOS_DO_SEGUNDO, MALTORIO].map((r) => ({
    nome: r.titulo,
    cor: r.cor,
    d: Object.entries(areas)
      .filter(([dono]) => dono === r.nome || dono.startsWith(`${r.nome}/`))
      .map(([, d]) => d)
      .join(""),
    x: SEGUNDO_CONTINENTE.x + r.label[0],
    y: SEGUNDO_CONTINENTE.y + r.label[1],
  }));
  // Mesmo método de Mir: ducados de áreas parecidas em volta de uma capital redonda
  const divididos = REINOS_DIVIDIDOS.map(({ reino, capital, desvio, estados }) => {
    const terra: [number, number][] = [];
    const celula = new Map<[number, number], [number, number]>(); // linha e coluna de cada ponto
    grade.forEach((linha, j) =>
      linha.forEach((dono, i) => {
        if (dono !== reino) return;
        const [x, y] = entortarDivisa([px(i), py(j)]);
        const ex = x / SEGUNDO_CONTINENTE.rx;
        const ey = y / SEGUNDO_CONTINENTE.ry;
        if (Math.hypot(ex, ey) < litoralAstral(Math.atan2(ey, ex)) - 0.02 && y + SEGUNDO_CONTINENTE.y > -500) {
          const ponto: [number, number] = [x + SEGUNDO_CONTINENTE.x, y + SEGUNDO_CONTINENTE.y];
          terra.push(ponto);
          celula.set(ponto, [i, j]);
        }
      })
    );
    const media = (pontos: [number, number][], eixo: 0 | 1) => pontos.reduce((t, p) => t + p[eixo], 0) / pontos.length;
    const cx = media(terra, 0);
    const cy = media(terra, 1);
    const fora = Math.hypot(cx - SEGUNDO_CONTINENTE.x, cy - SEGUNDO_CONTINENTE.y) || 1;
    const centro = {
      x: desvio === "centro" ? cx : desvio === "oeste" ? cx - 24 : cx + ((cx - SEGUNDO_CONTINENTE.x) / fora) * 32,
      y: desvio === "centro" ? cy + (reino === "Alstramund" ? 45 : 0) : desvio === "oeste" ? cy : cy + ((cy - SEGUNDO_CONTINENTE.y) / fora) * 32,
    };
    const raio = Math.sqrt((terra.length * PASSO * PASSO) / (estados.length + 1) / Math.PI) * 0.7;
    const resto = terra.filter(([x, y]) => Math.hypot(x - centro.x, y - centro.y) > raio);
    const alcance = Math.sqrt((terra.length * PASSO * PASSO) / Math.PI) * 0.65;
    const ducados = estados.map(({ nome, angulo, parte = 1, distancia = 1 }: { nome: string; angulo: number; parte?: number; distancia?: number }) => {
      const sx = centro.x + Math.cos((angulo * Math.PI) / 180) * alcance * distancia;
      const sy = centro.y + Math.sin((angulo * Math.PI) / 180) * alcance * distancia;
      return { nome, parte, sx, sy, x: sx, y: sy, peso: 0 };
    });
    // ajusta os pesos até as quatro áreas ficarem parecidas
    // "parte" deixa um ducado maior ou menor que os outros
    const totalDePartes = ducados.reduce((t, d) => t + d.parte, 0);
    for (let volta = 0; volta < 260; volta++) {
      const somas = ducados.map(() => [0, 0, 0]);
      for (const [x, y] of resto) {
        let melhor = 0;
        let menor = Infinity;
        ducados.forEach((d, i) => {
          const valor = (x - d.sx) ** 2 + (y - d.sy) ** 2 - d.peso;
          if (valor < menor) {
            menor = valor;
            melhor = i;
          }
        });
        somas[melhor][0] += x;
        somas[melhor][1] += y;
        somas[melhor][2] += 1;
      }
      ducados.forEach((d, i) => {
        const [tx, ty, n] = somas[i];
        d.peso += ((resto.length * d.parte) / totalDePartes - n) * (volta < 180 ? 6 : 2);
        if (n) {
          d.x = tx / n;
          d.y = ty / n;
        }
      });
    }
    // castelo ducal no miolo do território: longe das divisas e do litoral, perto do meio
    const dono = (p: [number, number]) =>
      ducados.reduce((m, d) => ((p[0] - d.sx) ** 2 + (p[1] - d.sy) ** 2 - d.peso < (p[0] - m.sx) ** 2 + (p[1] - m.sy) ** 2 - m.peso ? d : m), ducados[0]);
    ducados.forEach((d) => {
      const dentro = resto.filter((p) => dono(p) === d);
      const chaves = new Set(dentro.map((p) => celula.get(p)!.join()));
      const borda = dentro.filter((p) => {
        const [i, j] = celula.get(p)!;
        return [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]].some((v) => !chaves.has(v.join()));
      });
      let melhor = -Infinity;
      const meio = { x: d.x, y: d.y };
      dentro.forEach(([x, y]) => {
        const folga = Math.min(...borda.map(([bx, by]) => Math.hypot(bx - x, by - y)));
        const nota = folga - 0.35 * Math.hypot(x - meio.x, y - meio.y);
        if (nota > melhor) {
          melhor = nota;
          d.x = x;
          d.y = y;
        }
      });
    });
    return { reino, capital: { nome: capital, ...centro, raio }, ducados };
  });
  return { paises, divisas, divididos };
}

// Cadeia de montanhas de norte a sul na lateral leste do Continente Astral
// (para passar para o oeste, troque LADO_DA_SERRA para -1)
const LADO_DA_SERRA = 1;
const SERRA_ASTRAL: [number, number, number][] = Array.from({ length: 34 }, (_, i) => {
  const a = ((-68 + (136 * i) / 33) * Math.PI) / 180;
  const raio = litoralAstral(a) - 0.14 + (i % 2 ? 0.03 : -0.03); // acompanha o litoral, sem entrar na água
  return [
    SEGUNDO_CONTINENTE.x + LADO_DA_SERRA * SEGUNDO_CONTINENTE.rx * raio * Math.cos(a),
    Math.max(-440, SEGUNDO_CONTINENTE.y + SEGUNDO_CONTINENTE.ry * raio * Math.sin(a)), // norte arredondado
    0.65 + 0.2 * (i % 3),
  ];
});

const ASTRAL = montarAstral();
// Empurra as áreas de coleta para longe dos castelos, para não os taparem
const CASTELOS = [
  ...Object.values(CAPITAIS),
  ...Object.values(DUCADOS).flat(),
  ...ASTRAL.divididos.flatMap(({ capital, ducados }) => [capital, ...ducados]),
];
function afastar(x: number, y: number, minimo: number): [number, number] {
  for (let volta = 0; volta < 6; volta++) {
    for (const c of CASTELOS) {
      const d = Math.hypot(x - c.x, y - c.y);
      if (d >= minimo) continue;
      const angulo = d ? Math.atan2(y - c.y, x - c.x) : Math.PI / 4;
      x = c.x + minimo * Math.cos(angulo);
      y = c.y + minimo * Math.sin(angulo);
    }
  }
  return [x, y];
}
// Um local de coleta por reino: [reino, tipo]
const COLETA_DE_MIR: [string, string][] = [
  ["maurisia", "Serraria"], ["ferrinte", "Minas de ferro"], ["tyros", "Pedreira"], ["islav", "Serraria"], ["fjordan", "Pedreira"],
];
const COLETA_DE_ASTRAL: Record<string, string> = {
  Alstramund: "Minas de ferro", Huntario: "Serraria", Caliros: "Pedreira", Anis: "Serraria",
  Lunaris: "Pedreira", Hantero: "Minas de ferro", "Maltório": "Serraria",
};
const LOCAIS_DE_COLETA = [
  ...COLETA_DE_MIR.map(([reino, local]) => {
    // posições fixas onde o desvio automático jogava o local para fora do reino
    const fixo = ({ tyros: [478, 572], islav: [220, 425] } as Record<string, [number, number]>)[reino];
    if (fixo) return { local, x: fixo[0], y: fixo[1], fixo: true };
    return { local, x: CAPITAIS[reino].x + 75, y: CAPITAIS[reino].y + 45, fixo: false };
  }),
  ...ASTRAL.paises.map(({ nome, x, y }) => ({
    local: COLETA_DE_ASTRAL[nome.split(" de ").pop()!],
    x,
    y: y + 50, // abaixo do nome do reino
  })),
].map((j) => {
  const [x, y] = "fixo" in j && j.fixo ? [j.x, j.y] : afastar(j.x, j.y, 90); // a área maior não encosta nos castelos
  return { local: j.local, x, y };
});
const MATAS = LOCAIS_DE_COLETA.filter((j) => j.local === "Serraria").map((j): [number, number] => [j.x, j.y]);
const JAZIDAS_LIVRES = LOCAIS_DE_COLETA.filter((j) => j.local !== "Serraria");

const MANCHAS_ASTRAL: [number, number][] = [
  [1120, -300], [1330, -430], [1600, -330], [1820, -250], [1500, -60], [1720, 60], [1330, 130], [1110, 40], [1620, -130],
];

type Props = {
  estoque?: object; // inventário do jogador
  onDoar?: (item: string, quantidade: number) => void; // retira do inventário
  paineis?: Record<string, React.ReactNode>;
  atividade?: string;
  aoAbrirPainel?: () => void;
  onColetar?: (local: string) => void;
  onPartir?: () => void; // o boneco saiu do local de coleta
  onReceber?: (item: string, quantidade: number) => void; // põe no inventário
  onSelectRegiao?: (regiao: RegiaoInfo) => void;
  regiaoSelecionadaId?: string;
};

// CONSTRUÇÕES DAS CAPITAIS: todas começam como canteiro de obras
// Imagem mostrada a partir do nível 1. Sem imagem, continua o canteiro.
const IMAGENS_NIVEL_1: Record<string, string> = {
  Prefeitura: imagemPrefeitura,
  Mercado: imagemMercado,
  "Estábulo": imagemEstabulo,
  Muralhas: imagemMuralha,
  Banco: imagemBanco,
  Macieira: imagemMacieira,
  Quartel: imagemQuartel,
  Tavernas: imagemTaverna,
};

type Material = "pedra" | "ferro" | "palha" | "pregos" | "tabuas";
const MATERIAIS: Material[] = ["pedra", "ferro", "palha", "pregos", "tabuas"];
const NOMES: Record<Material, string> = { pedra: "Pedra", ferro: "Ferro", palha: "Palha", pregos: "Pregos", tabuas: "Tábuas" };
// Pagamento do sistema, em cobres, por unidade doada
const PAGAMENTO: Record<Material, number> = { pedra: 25, ferro: 40, palha: 5, pregos: 10, tabuas: 80 };

const custo = (pedra: number, ferro: number, palha: number, pregos: number, tabuas: number) =>
  ({ pedra, ferro, palha, pregos, tabuas });
// Construções fora desta lista ainda não têm custo definido
// Nome de cada material dentro do inventário
const ITEM_DO_INVENTARIO: Record<Material, string> = {
  pedra: "pedra", ferro: "minerioDeferro", palha: "palha", pregos: "pregos", tabuas: "tabuas",
};

const CUSTOS: Partial<Record<string, Record<Material, number>>> = {
  Mercado: custo(200, 40, 200, 110, 30),
  Prefeitura: custo(250, 50, 200, 150, 75),
  "Estábulo": custo(60, 30, 200, 150, 75),
  Quartel: custo(250, 80, 250, 200, 100),
  Banco: custo(300, 100, 150, 240, 60),
  Muralhas: custo(1000, 150, 100, 100, 50),
  "Guilda dos Ofícios": custo(300, 80, 200, 160, 80),
};

// Moedas, da maior para a menor. "vale" é em cobres (1 prata = 100 cobres, 1 ouro = 10 pratas, 1 dobrão = 100 ouros).
const MOEDAS = [
  { nome: "Dobrão de ouro", vale: 100000, imagem: moedaDobrao },
  { nome: "Ouro", vale: 1000, imagem: moedaOuro },
  { nome: "Prata", vale: 100, imagem: moedaPrata },
  { nome: "Cobre", vale: 1, imagem: moedaCobre },
];

// Mostra um saldo em cobres já trocado pelas moedas maiores
function Saldo({ cobres }: { cobres: number }) {
  let resto = cobres;
  return (
    <span style={{ display: "inline-flex", gap: 8, alignItems: "center", verticalAlign: "middle" }}>
      {MOEDAS.map((moeda) => {
        const quantidade = Math.floor(resto / moeda.vale);
        resto %= moeda.vale;
        return (
          <span key={moeda.nome} title={moeda.nome} style={{ display: "inline-flex", gap: 2, alignItems: "center" }}>
            <img src={moeda.imagem} alt={moeda.nome} style={{ width: 20, height: 20 }} />
            {quantidade}
          </span>
        );
      })}
    </span>
  );
}

// LOJA
const PACOTES_DE_RUBIUS = [
  { nome: "Punhado de Rubius", rubius: 40, bonus: 0, preco: "R$ 11,90", imagem: imagemPunhado },
  { nome: "Bolsa de Rubius", rubius: 120, bonus: 10, preco: "R$ 29,90", imagem: imagemBolsa },
  { nome: "Baú Pequeno de Rubius", rubius: 300, bonus: 40, preco: "R$ 74,90", imagem: imagemBauPequeno },
  { nome: "Baú do Soberano", rubius: 800, bonus: 140, preco: "R$ 199,90", imagem: imagemBauSoberano },
];
// Câmbio: 1 dobrão = 5 rubius
const COBRES_POR_DOBRAO = 100000;
const RUBIUS_POR_DOBRAO = 5;

function Rubi({ tamanho = 18 }: { tamanho?: number }) {
  return <img src={imagemRubius} alt="Rubius" style={{ height: tamanho, width: "auto", verticalAlign: "middle" }} />;
}

// Guarda o progresso no navegador
function usarSalvo<V>(chave: string, inicial: V) {
  const [valor, setValor] = useState<V>(() => {
    try {
      const salvo = localStorage.getItem(chave);
      return salvo ? (JSON.parse(salvo) as V) : inicial;
    } catch {
      return inicial;
    }
  });
  React.useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch {
      // sem armazenamento, segue só na memória
    }
  }, [chave, valor]);
  return [valor, setValor] as const;
}

// Construções que já começam prontas
const NIVEL_INICIAL: Partial<Record<string, number>> = { Mercado: 1, Prefeitura: 1, /* abertos para teste */ Macieira: 1 };

const CONSTRUCOES_DA_CAPITAL: [string, string][] = [
  ["Prefeitura", "Administração da cidade."],
  ["Mercado", "Compra e venda de mercadorias."],
  ["Quartel", "Tropas e defesa da cidade."],
  ["Banco", "Guarda de moedas."],
  ["Macieira", "Pomar de maçãs."],
  ["Estábulo", "Compra e venda de animais."],
  ["Muralhas", "Proteção da cidade."],
  ["Tavernas", "Descanso e encontro dos viajantes."],
  ["Guilda dos Ofícios", "Reúne os artesãos e seus ofícios."],
];

// inclinação automática: de longe olha de cima (globo); de perto deita a câmera (3D)
const inclinacaoDoZoom = (zoom: number) => Math.round(Math.max(0, Math.min(1, (zoom - 0.6) / 1.8)) * 55);

// "x,y x,y ..." com pontos extras nas retas compridas, para curvarem junto com o globo
function adensar(pontos: string) {
  const p = pontos.trim().split(/\s+/).map((par) => par.split(",").map(Number));
  return p
    .flatMap(([x, y], i) => {
      const [px, py] = p[(i + 1) % p.length];
      const partes = Math.max(1, Math.ceil(Math.hypot(px - x, py - y) / 15));
      return Array.from({ length: partes }, (_, j) => `${x + ((px - x) * j) / partes},${y + ((py - y) * j) / partes}`);
    })
    .join(" ");
}

// alavanca: empurrar para os lados gira, para cima e para baixo inclina
function Alavanca({ aoMover }: { aoMover: (giro: number, inclinacao: number) => void }) {
  const [pino, setPino] = useState({ x: 0, y: 0 });
  const [segurando, setSegurando] = useState(false);
  const [ajuda, setAjuda] = useState(false);
  const atual = useRef({ x: 0, y: 0, aoMover });
  atual.current.aoMover = aoMover;
  useEffect(() => {
    if (!segurando) return;
    const relogio = setInterval(() => {
      const { x, y, aoMover } = atual.current;
      if (x || y) aoMover((x / 18) * 3, (-y / 18) * 1.5);
    }, 30);
    return () => clearInterval(relogio);
  }, [segurando]);
  function empurrar(e: React.PointerEvent<HTMLButtonElement>) {
    const caixa = e.currentTarget.getBoundingClientRect();
    let x = e.clientX - caixa.left - caixa.width / 2;
    let y = e.clientY - caixa.top - caixa.height / 2;
    const d = Math.hypot(x, y);
    if (d > 18) { x = (x / d) * 18; y = (y / d) * 18; }
    atual.current.x = x;
    atual.current.y = y;
    setPino({ x, y });
  }
  function soltar() {
    atual.current.x = 0;
    atual.current.y = 0;
    setPino({ x: 0, y: 0 });
    setSegurando(false);
  }
  return (
    <div style={{ position: "relative" }} onPointerEnter={() => setAjuda(true)} onPointerLeave={() => setAjuda(false)}>
      <button
        type="button"
        aria-label="Alavanca: girar e inclinar o mapa"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setSegurando(true); empurrar(e); }}
        onPointerMove={(e) => { if (segurando) empurrar(e); }}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        onFocus={() => setAjuda(true)}
        onBlur={() => setAjuda(false)}
        onKeyDown={(e) => {
          const passo: Record<string, [number, number]> = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, 4], ArrowDown: [0, -4] };
          const p = passo[e.key];
          if (!p) return;
          e.preventDefault();
          aoMover(p[0], p[1]);
        }}
        style={{ width: 56, height: 56, borderRadius: "50%", border: "2px solid #B08A47", background: "#2D1A0E", cursor: "pointer", position: "relative", touchAction: "none", padding: 0 }}
      >
        <span style={{ position: "absolute", left: 14 + pino.x, top: 14 + pino.y, width: 24, height: 24, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF0CF, #D4AF6A 55%, #8E6A3A)", pointerEvents: "none" }} />
      </button>
      {ajuda && !segurando && (
        <div role="tooltip" style={{ position: "absolute", left: 72, top: 0, width: 230, padding: "10px 12px", borderRadius: 10, background: "#4B2B15", border: "1px solid #B08A47", color: "#F3DFB6", fontFamily: "Georgia, serif", fontSize: 13, lineHeight: 1.45, pointerEvents: "none", textAlign: "left" }}>
          <strong style={{ color: "#FFE7A8" }}>Comandos do mapa</strong>
          <ul style={{ margin: "6px 0 0", paddingLeft: 16 }}>
            <li>Arrastar: mover o mapa</li>
            <li>Roda do mouse ou clique duplo: zoom</li>
            <li>Botão direito, Ctrl, Shift, Alt ou botão da roda + arrastar: girar e inclinar</li>
            <li>Alavanca: empurre para girar e inclinar; depois de clicar nela, use as setas</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export const MundoReinos: React.FC<Props> = ({
  onSelectRegiao,
  regiaoSelecionadaId,
  paineis = {},
  estoque,
  onDoar,
  atividade,
  aoAbrirPainel,
  onColetar,
  onPartir,
  onReceber,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const girando = useRef(false);
  const [painelRegiao, setPainelRegiao] = useState<RegiaoInfo | null>(null);
  const [painelDucado, setPainelDucado] = useState<{ nome: string; regiao: string } | null>(null);
  const [menuAberto, setMenuAberto]= useState(true);
  const [AbaAtiva, setAbaAtiva] = useState<string | null>(null);
  // nível de cada construção, por capital. Ex.: niveis["Capital de Koraxia|Mercado"]
  const [niveis, setNiveis] = usarSalvo<Record<string, number>>("reinos_niveis_v2", {});
  const [doado, setDoado] = usarSalvo<Record<string, number>>("reinos_doado_v2", {});
  const { cobres, rubius, erro: erroSaldo, cambiar, comprarTeste, pagarDoacao, atualizar } = useSaldo();

  const [dentro, setDentro] = useState<string | null>(null);
  const noInventario = (mat: Material) =>
    Math.max(0, Math.floor(Number((estoque as Record<string, unknown> | undefined)?.[ITEM_DO_INVENTARIO[mat]] ?? 0)) || 0);
  const [lojaAberta, setLojaAberta] = useState(false);
  const [avisoLoja, setAvisoLoja] = useState("");
  const [quantosDobroes, setQuantosDobroes] = useState(1);
  const [canteiro, setCanteiro] = useState<string | null>(null);
  const { local, viajar, cancelar, restante, rota } = useViagem(LUGARES, "Capital de Maurísia") // todo personagem novo começa aqui;
  // ao viajar, fecha a coleta do lugar anterior
  const localAnterior = useRef(`${local.x},${local.y}`);
  useEffect(() => {
    const posicao = `${local.x},${local.y}`; // há várias florestas com o mesmo nome
    if (localAnterior.current === posicao) return;
    localAnterior.current = posicao;
    onPartir?.();
  }, [local.x, local.y]);
  const [areaDeColeta, setAreaDeColeta] = useState<(Lugar & { coleta: string }) | null>(null);
  // no local, o clique abre a coleta; longe, abre as opções de viagem
  function abrirColeta(area: Lugar & { coleta: string }) {
    setPainelRegiao(null);
    setPainelDucado(null);
    if (mesmoLugar(local, area)) {
      setAreaDeColeta(null);
      onColetar?.(area.coleta);
    } else setAreaDeColeta(area);
  }
  const destino = painelDucado ? LUGARES.find((l) => l.nome === painelDucado.nome) : undefined;
  const estaNoDestino = !!destino && mesmoLugar(local, destino);
  const [capitalAberta, setCapitalAberta] = useState<{ nome: string; regiao: string } | null>(null);
  const [modo, setModo] = useState<"politico" | "recursos">("politico");
  const [seguir, setSeguir] = useState(true); // a câmera acompanha o boneco
  const [rumo, setRumo] = useState(0); // para onde a câmera olha: 0 = norte
  const [inclinacaoManual, setInclinacao] = useState<number | null>(null); // null = automática, pelo zoom
  // CÂMERA ÚNICA: um globo visto em perspectiva. De longe aparece o planeta; ao aproximar, vira 3D.
  // offset.x é a longitude e offset.y a latitude que estão no centro da tela
  const rad = Math.PI / 180;
  const RAIO = 480 * 3; // globo três vezes mais largo
  const GRAUS = 0.05 / 3; // graus por unidade do mapa (acompanha o tamanho do globo)
  const TERRITORIO = 1.12 * 1.2 * 2; // tamanho das terras (lugares duas vezes mais afastados)
  const FOCO = 1100; // menor = perspectiva mais forte
  // 0 = vista de cima; ao afastar, endireita para o planeta ficar no meio da tela
  const inclinacao = (inclinacaoManual ?? inclinacaoDoZoom(zoom)) * Math.max(0, Math.min(1, (zoom - 0.3) / 0.7));
  const DIST = FOCO / zoom; // distância da câmera até o centro da tela
  const CENTRO_Y = 350 + 50 * Math.min(1, inclinacao / 55); // desce um pouco para sobrar céu
  const sI = Math.sin(inclinacao * rad), cI = Math.cos(inclinacao * rad);
  const sR = Math.sin(rumo * rad), cR = Math.cos(rumo * rad);
  const sL = Math.sin(offset.y * rad), cL = Math.cos(offset.y * rad);
  // direção do centro do globo até a câmera
  const DC = Math.hypot(DIST * sI, DIST * cI + RAIO);
  const cam = [0, (-DIST * sI) / DC, (DIST * cI + RAIO) / DC];
  const limite = RAIO / DC; // abaixo disso o ponto está atrás do horizonte
  // ponto da esfera (leste, norte, cima) para a tela
  function naTela(e: number, n: number, c: number): [number, number, number] {
    const altura = RAIO * (c - 1);
    const fundura = RAIO * n * sI - altura * cI + DIST;
    const f = FOCO / Math.max(DIST * 0.15, fundura);
    return [500 + RAIO * e * f, CENTRO_Y - (RAIO * n * cI + altura * sI) * f, fundura];
  }
  // devolve [x na tela, y na tela, escala pela distância (0 = escondido)]
  function projetar(mx: number, my: number): [number, number, number] {
    const lon = ((500 + (mx - 500) * TERRITORIO - 500) * GRAUS - offset.x) * rad;
    const lat = Math.max(-90, Math.min(90, -(my - 350) * TERRITORIO * GRAUS)) * rad;
    const leste = Math.cos(lat) * Math.sin(lon);
    const norte = cL * Math.sin(lat) - sL * Math.cos(lat) * Math.cos(lon);
    let c = sL * Math.sin(lat) + cL * Math.cos(lat) * Math.cos(lon);
    let e = leste * cR - norte * sR;
    let n = leste * sR + norte * cR;
    const frente = n * cam[1] + c * cam[2];
    const visivel = frente > limite;
    if (!visivel) {
      // o que está atrás fica preso no horizonte
      const pn = n - frente * cam[1];
      const pc = c - frente * cam[2];
      const k = Math.sqrt(1 - limite * limite) / (Math.hypot(e, pn, pc) || 1);
      e *= k;
      n = limite * cam[1] + pn * k;
      c = limite * cam[2] + pc * k;
    }
    const [sx, sy, fundura] = naTela(e, n, c);
    return [sx, sy, visivel && fundura > DIST * 0.3 ? DIST / fundura : 0];
  }
  // contorno do planeta (o horizonte), como aparece na tela
  const horizonteDoGlobo = Array.from({ length: 180 }, (_, i) => {
    const t = (i / 180) * Math.PI * 2;
    const r = Math.sqrt(1 - limite * limite);
    const [sx, sy] = naTela(
      r * Math.sin(t),
      limite * cam[1] + r * Math.cos(t) * cam[2],
      limite * cam[2] - r * Math.cos(t) * cam[1]
    );
    return [sx, sy];
  });
  const DISCO = "M" + horizonteDoGlobo.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L") + " Z";
  const HORIZONTE_Y = horizonteDoGlobo[0][1];
  const perto = Math.max(0, Math.min(1, (zoom - 0.5) / 1.2)); // 0 = no espaço, 1 = com céu
  // curva um caminho ou lista de pontos; some se estiver todo do outro lado
  function G(d: string) {
    let visivel = false;
    // lista de pontos (sem letras): acrescenta pontos no meio das retas compridas
    if (!/[A-Za-z]/.test(d)) d = adensar(d);
    const curvo = d.replace(/(-?[\d.]+)([ ,])(-?[\d.]+)/g, (_, x, sep, y) => {
      const [sx, sy, k] = projetar(Number(x), Number(y));
      if (k > 0) visivel = true;
      return `${sx.toFixed(1)}${sep}${sy.toFixed(1)}`;
    });
    return visivel ? curvo : "";
  }
  // posiciona um objeto em pé, menor quando está longe
  function T(x: number, y: number) {
    const [sx, sy, k] = projetar(x, y);
    return k > 0 ? `translate(${sx} ${sy}) scale(${0.42 * zoom * Math.min(1.5, Math.max(0.35, k))})` : "scale(0)";
  }
  // o que fica deitado no chão (manchas, marcas): acompanha o giro e a inclinação
  function Chao(x: number, y: number) {
    const [sx, sy, k] = projetar(x, y);
    if (k <= 0) return "scale(0)";
    const passo = 4;
    const [ax, ay] = projetar(x + passo, y);
    const [bx, by] = projetar(x, y + passo);
    const m = 0.42 / (passo * TERRITORIO);
    return `matrix(${(ax - sx) * m} ${(ay - sy) * m} ${(bx - sx) * m} ${(by - sy) * m} ${sx} ${sy})`;
  }
  const fundo = (x: number, y: number) => projetar(x, y)[1];
  // leva a câmera até o boneco
  function centralizar() {
    setOffset({ x: (local.x - 500) * TERRITORIO * GRAUS, y: -(local.y - 350) * TERRITORIO * GRAUS });
  }
  useEffect(() => {
    if (seguir) centralizar();
  }, [seguir, local.x, local.y]);
  // gira e inclina a câmera (alavanca, teclado e arrastar com o botão direito)
  function girar(graus: number, mais: number) {
    setRumo((r) => (r + graus + 360) % 360);
    if (mais) setInclinacao((i) => Math.min(70, Math.max(0, (i ?? inclinacaoDoZoom(zoom)) + mais)));
  }
  const svgRef = useRef<SVGSVGElement | null>(null);

  const detalhes = zoom >= 0.9; // abaixo disso, só a terra
  const mostrarDucados = zoom >= 1.8;
  const [regiaoAberta, setRegiaoAberta] = useState<string | null>(null);
  const activeRegionId = regiaoSelecionadaId ?? regiaoAberta;
  const selectedRegion = useMemo(
    () => REGIOES_REINOS.find((reg) => reg.id === activeRegionId) ?? null,
    [activeRegionId]
  );

  function changeZoom(amount: number) {
    setZoom((current) => Math.min(14, Math.max(0.2, current * (1 + amount))));
  }

  function handleWheel(event: React.WheelEvent<SVGSVGElement>) {
    event.preventDefault();
    changeZoom(event.deltaY < 0 ? 0.12 : -0.12);
  }

  function startDrag(event: React.PointerEvent<SVGSVGElement>) {
    if (event.button > 2) return;
    // botão direito, roda, ctrl, shift ou alt: em vez de mover, gira e inclina
    girando.current = event.button !== 0 || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey;
    setDragging(true);
    setDragStart({ x: event.clientX, y: event.clientY });
  }

  function moveDrag(event: React.PointerEvent<SVGSVGElement>) {
    if (!dragging) return;
    const dx = event.clientX - dragStart.x;
    const dy = event.clientY - dragStart.y;
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      if (Math.hypot(dx, dy) < 5) return;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setDragStart({ x: event.clientX, y: event.clientY });
    if (girando.current) {
      girar(dx * 0.4, -dy * 0.3);
      return;
    }
    setSeguir(false); // arrastou: a câmera fica solta
    const caixa = event.currentTarget.getBoundingClientRect();
    const porPixel = 1 / Math.max(caixa.width / 1000, caixa.height / 700) / zoom;
    const direita = -dx * porPixel;
    const adiante = (dy * porPixel) / Math.max(0.4, cI);
    const leste = direita * cR + adiante * sR;
    const norte = -direita * sR + adiante * cR;
    const grausPorUnidade = 1 / (RAIO * rad);
    setOffset((o) => ({
      x: o.x + (leste * grausPorUnidade) / Math.max(0.2, Math.cos(o.y * rad)),
      y: Math.max(-80, Math.min(80, o.y + norte * grausPorUnidade)),
    }));
  }

  function endDrag() {
    setDragging(false);
  }

  function abrirAba(nome: string, manterAberta = false) {
    setAreaDeColeta(null);
    aoAbrirPainel?.();
    setPainelRegiao(null);
    setPainelDucado(null);
    setAbaAtiva((atual) => (atual === nome && !manterAberta ? null : nome));
  }

  function selectRegion(region: RegiaoInfo) {
    setAreaDeColeta(null);
    setPainelDucado(null);
    setPainelRegiao(region);
    setRegiaoAberta(region.id);
    onSelectRegiao?.(region);
  }

  function selectDucado(nome: string, regiao: string) {
    setAreaDeColeta(null);
    setPainelRegiao(null);
    setPainelDucado({ nome, regiao });
  }

  return (
    <div
      // o tradutor do navegador troca os textos e impede que os números se atualizem
      translate="no"
      className="notranslate"
      lang="pt-BR"
      style={{ position: 'fixed', inset: 0, overflow: 'hidden', background: '#182738', color: '#E2D9CE' }}
    >
            <header
           style={{
           position: "absolute",
           top: 0,
           left: 0,
           right: 0,
           zIndex: 20,
           display: "flex",
           flexDirection: "row",
           alignItems: "center",
           justifyContent: "space-between",
           flexWrap: "wrap",
           rowGap: 6,
           backgroundColor: "rgba(75, 43, 21, 0.95)",
           borderBottom: "1px solid #8E6A3A",
           padding: "8px 16px",
           color: "#F3DFB6",
            }}
            >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
           <span
            style={{
           fontFamily: "Georgia, serif",
           fontSize: "16px",
           fontWeight: "bold",
           letterSpacing: "0.2em",
             }}
          >
          REINOS
          </span>
          {/* Rubius: clicar abre a loja */}
          <button
            type="button"
            title="Abrir a loja"
            aria-label={`${rubius} Rubius. Abrir a loja`}
            onClick={() => {
              setAvisoLoja("");
              setLojaAberta(true);
            }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 6, marginRight: 8, padding: "3px 10px",
              background: "#2D1A0E", border: "1px solid #B08A47", borderRadius: 9999, color: "#F3DFB6",
              fontFamily: "Georgia, serif", fontWeight: "bold", cursor: "pointer", pointerEvents: "auto",
            }}
          >
            <Rubi tamanho={24} /> {rubius} <span style={{ color: "#D4AF6A" }}>+</span>
          </button>
          </div>
          <span
          style={{
          backgroundColor: "#2D1A0E",
          border: "1px solid #B08A47",
          borderRadius: "9999px",
          padding: "2px 12px",
          fontSize: "12px",
          fontWeight: "bold",
          maxWidth: "100%",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 8,
          }}
          >
         {atividade ?? "Personagem livre"} <Saldo cobres={cobres} />
          {erroSaldo && <span role="alert" style={{ color: "#E8A08A", fontSize: 12 }}>{erroSaldo}</span>}
        </span>
        </header>
      {!seguir && (
        <button type="button" onClick={() => { setSeguir(true); centralizar(); }}
          style={{ position: 'absolute', right: 12, top: 188, zIndex: 25, padding: '8px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontFamily: 'Georgia, serif', border: '1px solid #D4AF6A', color: '#F3DFB6', background: '#3B2313' }}>
          📍 Voltar ao boneco
        </button>
      )}

      {/* ROSA DOS VENTOS */}
      <svg
        viewBox="-50 -50 100 100"
        aria-label="Rosa dos ventos"
        style={{ position: 'absolute', left: 12, bottom: 64, width: 84, height: 84, zIndex: 20, pointerEvents: 'none' }}
      >
        <circle r="31" fill="rgba(59, 35, 19, 0.85)" stroke="#D4AF6A" strokeWidth="1.5" />
        <g transform={`rotate(${-rumo})`}>
        <path d="M-20 -20 L0 -5 L20 -20 L5 0 L20 20 L0 5 L-20 20 L-5 0 Z" fill="#9C7A45" />
        <path d="M0 -36 L7 -7 L36 0 L7 7 L0 36 L-7 7 L-36 0 L-7 -7 Z" fill="#F3DFB6" stroke="#3B2313" />
        <path d="M0 -36 L7 -7 L0 0 Z M36 0 L7 7 L0 0 Z M0 36 L-7 7 L0 0 Z M-36 0 L-7 -7 L0 0 Z" fill="#B08A47" />
        </g>
        {([['N', 0], ['L', 90], ['S', 180], ['O', 270]] as const).map(([letra, graus]) => [letra, 43 * Math.sin((graus - rumo) * rad), 4 - 43 * Math.cos((graus - rumo) * rad)] as const).map(([letra, x, y]) => (
          <text key={letra} x={x} y={y} textAnchor="middle" fontSize="11" fontWeight="bold" fontFamily="Georgia, serif" fill="#FFE7A8">
            {letra}
          </text>
        ))}
      </svg>

      {/* BOTÕES DE ZOOM */}
      <div style={{ position: 'absolute', right: 12, top: 140, zIndex: 25, display: 'flex', gap: 6 }}>
        <button type="button" style={{ background: '#3B2313', color: '#F3DFB6', border: '1px solid #D4AF6A', borderRadius: 6, minWidth: 40, height: 40, fontSize: 20, cursor: 'pointer' }} onClick={() => changeZoom(0.25)} aria-label="Aumentar zoom">＋</button>
        <button type="button" style={{ background: '#3B2313', color: '#F3DFB6', border: '1px solid #D4AF6A', borderRadius: 6, minWidth: 40, height: 40, fontSize: 20, cursor: 'pointer' }} onClick={() => changeZoom(-0.25)} aria-label="Diminuir zoom">－</button>
        <button
          type="button"
          style={{ background: '#3B2313', color: '#F3DFB6', border: '1px solid #D4AF6A', borderRadius: 6, minWidth: 40, height: 40, fontSize: 20, cursor: 'pointer' }}
          onClick={() => {
            setZoom(1);
            setRumo(0);
            setInclinacao(null);
            setSeguir(true);
            centralizar();
          }}
          aria-label="Redefinir visão"
        >
          ⟲
        </button>
      </div>

      <div style={{ width: '100%', height: '100%' }}>
        <svg
        ref={svgRef}
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
          onWheel={handleWheel}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onDoubleClick={() => changeZoom(0.5)}
          onContextMenu={(e) => e.preventDefault()}
          style={{ width: "100%", height: "100%", userSelect: "none", touchAction: "none", cursor: dragging ? "grabbing" : "grab" }}
        >
          <defs>
            <clipPath id="continente-reinos-clip">
              <path d={G(CONTORNO_EXTERNO)} />
            </clipPath>
            <linearGradient id="rocha-luz" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#C9C1B2" />
              <stop offset="0.65" stopColor="#8D8170" />
              <stop offset="1" stopColor="#5F6B3C" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="rocha-sombra" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6E665C" />
              <stop offset="0.65" stopColor="#4C443A" />
              <stop offset="1" stopColor="#3C4626" stopOpacity="0.25" />
            </linearGradient>
            <radialGradient id="copa" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#8DAA55" />
              <stop offset="55%" stopColor="#4C6B32" />
              <stop offset="100%" stopColor="#223A1E" />
            </radialGradient>
            <g id="carvalho">
              <ellipse cx="3" cy="9" rx="10" ry="3.5" fill="#152010" opacity="0.4" />
              <path d="M-1.5 9 L-1 1 L1 1 L2 9 Z" fill="#4A3421" />
              <path d="M-9 3 C-13 -2 -9 -7 -5 -7 C-6 -13 2 -15 4 -10 C10 -11 13 -4 9 -1 C12 4 5 8 1 5 C-3 8 -9 7 -9 3 Z" fill="url(#copa)" />
              <path d="M-6 -3 q3 -3 6 -1 M0 -9 q3 -2 5 1 M1 0 q3 -2 6 0 M-6 3 q2 -2 4 0" fill="none" stroke="#A9C173" strokeWidth="0.8" opacity="0.7" />
            </g>
            <g id="pinheiro">
              <ellipse cx="3" cy="9" rx="8" ry="3" fill="#152010" opacity="0.4" />
              <path d="M-1.2 9 L-0.8 3 L0.8 3 L1.6 9 Z" fill="#4A3421" />
              <path d="M0 -17 L4 -10 L2.5 -10 L7 -3 L4.5 -3.5 L9 5 Q0 8 -9 5 L-4.5 -3.5 L-7 -3 L-2.5 -10 L-4 -10 Z" fill="url(#copa)" />
              <path d="M0 -17 L4 -10 L2.5 -10 L7 -3 L4.5 -3.5 L9 5 Q5 6.5 1 6.5 Z" fill="#0F2214" opacity="0.35" />
            </g>
            <g id="monte0">
              <ellipse cx="4" cy="12" rx="30" ry="8" fill="#1F2A14" opacity="0.35" />
              <path d="M-28 13 L-19 3 L-15 1 L-9 -12 L-6 -13 L1 -34 L6 -22 L9 -21 L15 -7 L19 -4 L30 13 Q2 18 -28 13 Z" fill="url(#rocha-luz)" />
              <path d="M1 -34 L6 -22 L9 -21 L15 -7 L19 -4 L30 13 L8 15 L11 6 L3 -1 L7 -10 L2 -23 Z" fill="url(#rocha-sombra)" />
              <path d="M1 -34 L-6 -18 L-2 -20 L-1 -13 L3 -19 L5 -14 L8 -21 Z" fill="#F4F3EE" />
              <path d="M1 -34 L2 -23 L7 -10 L3 -1 L11 6 L8 15 M-8 -6 L-12 3 L-9 6 L-17 13 M13 -6 L12 1 L20 7 M-3 -12 L-7 -2 L-2 4 L-5 12" fill="none" stroke="#3A342C" strokeWidth="0.8" opacity="0.7" />
            </g>
            <g id="monte1">
              <ellipse cx="4" cy="12" rx="30" ry="8" fill="#1F2A14" opacity="0.35" />
              <path d="M-28 13 L-21 2 L-12 -11 L-3 -27 L3 -17 L10 -24 L17 -9 L23 -1 L30 13 Q2 18 -28 13 Z" fill="url(#rocha-luz)" />
              <path d="M-3 -27 L3 -17 L10 -24 L17 -9 L23 -1 L30 13 L8 15 L11 6 L3 -1 L7 -10 L-2 -16 Z" fill="url(#rocha-sombra)" />
              <path d="M-3 -27 L-10 -14 L-5 -16 L-3 -10 L0 -17 L3 -17 Z M10 -24 L6 -17 L10 -18 L11 -13 L14 -17 Z" fill="#F4F3EE" />
              <path d="M-3 -27 L-2 -16 L7 -10 L3 -1 L11 6 L8 15 M-8 -6 L-12 3 L-9 6 L-17 13 M13 -6 L12 1 L20 7 M-3 -12 L-7 -2 L-2 4 L-5 12" fill="none" stroke="#3A342C" strokeWidth="0.8" opacity="0.7" />
            </g>
            <g id="monte2">
              <ellipse cx="4" cy="12" rx="30" ry="8" fill="#1F2A14" opacity="0.35" />
              <path d="M-28 13 L-22 4 L-16 -2 L-13 -1 L-5 -18 L3 -30 L11 -17 L14 -18 L20 -3 L30 13 Q2 18 -28 13 Z" fill="url(#rocha-luz)" />
              <path d="M3 -30 L11 -17 L14 -18 L20 -3 L30 13 L8 15 L11 6 L3 -1 L7 -10 L4 -19 Z" fill="url(#rocha-sombra)" />
              <path d="M3 -30 L-3 -19 L1 -20 L2 -14 L6 -20 L9 -17 Z" fill="#F4F3EE" />
              <path d="M3 -30 L4 -19 L7 -10 L3 -1 L11 6 L8 15 M-8 -6 L-12 3 L-9 6 L-17 13 M13 -6 L12 1 L20 7 M-3 -12 L-7 -2 L-2 4 L-5 12" fill="none" stroke="#3A342C" strokeWidth="0.8" opacity="0.7" />
            </g>
            <pattern id="grama" width="46" height="46" patternUnits="userSpaceOnUse">
              <image href={imagemGrama} width="46" height="46" />
            </pattern>
            <pattern id="terra" width="42" height="42" patternUnits="userSpaceOnUse">
              <image href={imagemTerra} width="42" height="42" />
            </pattern>
            <radialGradient id="suave">
              <stop offset="35%" stopColor="white" />
              <stop offset="100%" stopColor="black" />
            </radialGradient>
            <mask id="manchas-terra" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="700">
              {/* poucas manchas, junto de pedreiras e minas */}
              {JAZIDAS_LIVRES.map(({ x, y }) => (
                <ellipse key={`${x}-${y}`} transform={Chao(x, y)} rx="40" ry="32" fill="url(#suave)" />
              ))}
            </mask>
            <filter id="sombra-continente">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          <g>
            <pattern id="ondas" width="34" height="18" patternUnits="userSpaceOnUse">
              <path d="M3 6 q4 -3 7 0 t7 0 M20 14 q3 -2 6 0 t6 0" fill="none" stroke="#8FB9C6" strokeWidth="0.4" opacity="0.45" />
            </pattern>
            <radialGradient id="volume" cx="38%" cy="32%" r="75%">
              <stop offset="55%" stopColor="#000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
            </radialGradient>
            {/* céu de fim de tarde aparece conforme se aproxima */}
            <linearGradient id="ceu" x1="0" y1={HORIZONTE_Y - 300} x2="0" y2={HORIZONTE_Y + 60} gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#4D4F74" />
              <stop offset="0.55" stopColor="#8B6A86" />
              <stop offset="0.82" stopColor="#D98D5F" />
              <stop offset="1" stopColor="#D9C3A0" />
            </linearGradient>
            <rect x="-500" y="-500" width="2000" height="1700" fill="url(#ceu)" opacity={perto} />
            {/* o planeta */}
            <path d={DISCO} fill="none" stroke="#8FC3C6" strokeWidth="14" opacity={0.3 * (1 - perto)} />
            <path d={DISCO} fill="#2F6079" stroke="#8FB9C6" />
            <path d={DISCO} fill="url(#ondas)" />
            <g>
            {/* Pontes de terra (o litoral dos continentes cobre as pontas) */}
            {PONTES_DESENHADAS.map((p) => (
              <g key={p.nome}>
                <title>{p.nome}</title>
                <path d={G(p.area)} fill="url(#grama)" />
                <path d={G(p.bordas)} fill="none" stroke="#1E1B18" strokeWidth="2.2" />
              </g>
            ))}

            {/* Outros continentes */}
            {OUTROS_CONTINENTES.map((c) => (
              <g key={c.nome}>
                <path d={G(c.d)} fill="none" stroke="#8FC3C6" strokeWidth={20.7 * Math.min(1.6, Math.max(0.25, zoom))} opacity="0.3" />
                <path d={G(c.d)} fill="url(#grama)" stroke="#1E1B18" strokeWidth="2.2" />
              </g>
            ))}

            {/* Impérios e reinos do Continente Astral */}
            {detalhes && (
              <>
                <clipPath id="recorte-astral">
                  <path d={G(OUTROS_CONTINENTES[0].d)} />
                </clipPath>
                <g clipPath="url(#recorte-astral)">
                  {ASTRAL.paises.map((pais) => (
                    <path
                      key={pais.nome}
                      d={G(pais.d)}
                      fill={modo === "politico" ? pais.cor : "transparent"}
                      stroke={modo === "politico" ? pais.cor : "none"}
                      strokeWidth="0.5"
                      opacity="0.55"
                    >
                      <title>{pais.nome}</title>
                    </path>
                  ))}
                  {/* manchas de terra sobre a grama, como em Mir */}
                  <mask id="terra-astral" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="700">
                    {MANCHAS_ASTRAL.map(([x, y]) => (
                      <ellipse key={`${x}-${y}`} transform={Chao(x, y)} rx="70" ry="50" fill="url(#suave)" />
                    ))}
                  </mask>
                  <rect width="1000" height="700" fill="url(#terra)" mask="url(#terra-astral)" opacity="0.85" style={{ pointerEvents: "none" }} />
                  {/* ducados de Anis e Lunaris */}
                  {mostrarDucados &&
                    ASTRAL.divididos.map(({ reino, capital, ducados }) => (
                      <g key={reino}>
                        <clipPath id={`reino-${reino}`}>
                          <path d={G(ASTRAL.paises.find((p) => p.nome === tituloDe(reino))!.d)} />
                        </clipPath>
                        <mask id={`fora-${reino}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="700">
                          <rect width="1000" height="700" fill="white" />
                          <circle transform={T(capital.x, capital.y)} r={capital.raio} fill="black" />
                        </mask>
                        <g clipPath={`url(#reino-${reino})`} mask={`url(#fora-${reino})`}>
                          {ducados.map((d) => (
                            <polygon
                              key={d.nome}
                              points={G(areaDoDucado(d, ducados, [[800, -700], [2200, -700], [2200, 350], [800, 350]]))}
                              fill="#F5E6BE"
                              fillOpacity={painelDucado?.nome === d.nome ? 0.35 : hoveredId === d.nome ? 0.18 : 0}
                              stroke="#F2DFB5"
                              strokeWidth="0.9"
                              style={{ cursor: "pointer" }}
                              onClick={() => selectDucado(d.nome, reino)}
                              onMouseEnter={() => setHoveredId(d.nome)}
                              onMouseLeave={() => setHoveredId(null)}
                            />
                          ))}
                        </g>
                        <circle
                          transform={T(capital.x, capital.y)}
                          r={capital.raio}
                          fill={painelDucado?.nome === capital.nome ? "rgba(212,175,106,0.45)" : "transparent"}
                          stroke="#FFD97A"
                          strokeWidth="2"
                          style={{ cursor: "pointer" }}
                          onClick={() => selectDucado(capital.nome, reino)}
                        />
                      </g>
                    ))}
                  <path d={G(ASTRAL.divisas)} fill="none" stroke="#F2DFB5" strokeWidth="1.4" strokeLinecap="round" />
                </g>
                <path d={G(OUTROS_CONTINENTES[0].d)} fill="none" stroke="#1E1B18" strokeWidth="2.2" />
                {SERRA_ASTRAL.filter(([x, y]) =>
                  ASTRAL.divididos.every(({ capital, ducados }) => [capital, ...ducados].every((c) => Math.hypot(c.x - x, c.y - y) > 45))
                ).map(([x, y, escala], i) => (
                  <use key={`serra-astral-${i}`} href={`#monte${i % 3}`} transform={`${T(x, y)} scale(${escala})`} style={{ pointerEvents: "none" }} />
                ))}
                {/* castelos no centro de cada território, como em Mir */}
                {mostrarDucados &&
                  ASTRAL.divididos.flatMap(({ reino, capital, ducados }) =>
                    [{ ...capital, regional: true }, ...ducados.map((d) => ({ ...d, regional: false }))].sort((a, b) => fundo(a.x, a.y) - fundo(b.x, b.y)).map((t) => (
                      <g key={t.nome} transform={T(t.x, t.y)}>
                        {/* o castelo da capital encolhe se o círculo for menor, e Thoria (com o rochedo) é centralizada */}
                        <g transform={t.nome === "Capital Thoria" ? "scale(0.9) translate(0 11)" : "raio" in t ? `scale(${Math.min(1, (t as { raio: number }).raio / 44)})` : undefined}>
                        {/* Thoria fica no alto de um rochedo baixo, que cabe no círculo da capital */}
                        {t.nome === "Capital Thoria" && (
                          <g>
                              {/* o topo tem o formato hexagonal da base da imagem CapitalReal */}
                              {/* barranco: alarga para baixo e termina no chão, com mato e pedras no pé */}
                              <path d="M-38 10 L-30 4 L30 4 L40 13 L31 24 L20 30 L0 32 L-19 29 L-31 22 Z" fill="#1d2415" opacity="0.35" />
                              <path d="M-34 4 L-14 16.5 L14 16.5 L34 4 L37 11 L29 20 L18 27 Q0 31 -18 27 L-29 20 L-37 11 Z" fill="#8B8170" />
                              <path d="M14 16.5 L34 4 L37 11 L29 20 L18 27 Z" fill="#5E5546" />
                              <path d="M-26 10 L-28 19 M-14 17 L-17 24 L-15 27 M1 18 L-1 26 M13 18 L17 26 M27 10 L31 17" fill="none" stroke="#3E362B" strokeWidth="0.8" />
                              <path d="M-38 11 q2 -4 5 -1 q2 -3 4 3 q3 1 3 6 q4 -3 7 3 q3 -1 4 4 q5 -3 8 2 q4 -4 7 0 q4 -4 8 0 q4 -3 7 -1 q1 -5 6 -4 q1 -5 6 -5 q1 -6 6 -6 q1 -4 4 -2 L34 19 L23 27 L12 30 L0 31 L-12 30 L-23 27 L-33 19 Z" fill="#6F8A45" />
                              <path d="M-27 20 l4 -3 5 2 1 4 -6 1 Z M9 27 l3 -3 5 1 1 3 -5 2 Z M27 17 l4 -2 3 3 -3 3 -4 -1 Z" fill="#A89E8B" stroke="#3E362B" strokeWidth="0.6" />
                              <path d="M-34 4 L-26 -8 L26 -8 L34 4 L14 16.5 L-14 16.5 Z" fill="#6F8A45" stroke="#2B2723" strokeWidth="0.8" strokeLinejoin="round" />
                            </g>
                        )}
                        <image
                          href={t.regional ? imagemCapital : t.nome.startsWith("Margrave") ? imagemMargraviado : imagemCapitalDucado}
                          x={t.regional ? -38 : t.nome.startsWith("Margrave") ? -20 : -24}
                          y={t.nome === "Capital Thoria" ? -60 : t.regional ? -51 : t.nome.startsWith("Margrave") ? -17 : -27}
                          width={t.regional ? 76 : t.nome.startsWith("Margrave") ? 40 : 48}
                          height={t.regional ? 86 : t.nome.startsWith("Margrave") ? 34 : 54}
                          style={{ cursor: "pointer" }}
                          onClick={() => selectDucado(t.nome, reino)}
                        />
                        </g>
                        <text
                          y={t.nome === "Capital Thoria" ? 49 : t.regional ? 52 : t.nome.startsWith("Margrave") ? 26 : 38}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="bold"
                          fontFamily="Georgia, serif"
                          fill="#FFF0CF"
                          stroke="#29251F"
                          strokeWidth="3"
                          paintOrder="stroke"
                          style={{ pointerEvents: "none" }}
                        >
                          {t.regional ? (
                            t.nome.replace("Capital ", "")
                          ) : t.nome.startsWith("Margrave ") ? (
                            <>
                              <tspan x="0">Margrave</tspan>
                              <tspan x="0" dy="13">{t.nome.replace("Margrave ", "")}</tspan>
                            </>
                          ) : (
                            t.nome
                          )}
                        </text>
                      </g>
                    ))
                  )}
                {/* de longe aparece o nome do reino; de perto, os dos estados */}
                {ASTRAL.paises.filter((pais) => !(mostrarDucados && REINOS_DIVIDIDOS.some((r) => pais.nome === tituloDe(r.reino)))).map((pais) => (
                  <text
                    key={pais.nome}
                    transform={T(pais.x, pais.y)}
                    textAnchor="middle"
                    fontSize="22"
                    fontWeight="bold"
                    fontFamily="Georgia, serif"
                    fill="#FFF0CF"
                    stroke="#29251F"
                    strokeWidth="4"
                    paintOrder="stroke"
                    style={{ pointerEvents: "none" }}
                  >
                    {pais.nome}
                  </text>
                ))}
              </>
            )}

            {/* Nomes dos continentes */}
            {zoom < 3 && [
              { nome: "Continente Mir", x: 480, y: detalhes ? 40 : 350 },
              { nome: SEGUNDO_CONTINENTE.nome, x: SEGUNDO_CONTINENTE.x, y: detalhes ? SEGUNDO_CONTINENTE.y - 330 : SEGUNDO_CONTINENTE.y },
            ].map((c) => (
              <text
                key={c.nome}
                transform={T(c.x, c.y)}
                textAnchor="middle"
                fontSize={44 / Math.min(1, zoom)}
                fontWeight="bold"
                fontFamily="Georgia, serif"
                fill="#FFE7A8"
                stroke="#29251F"
                strokeWidth="7"
                paintOrder="stroke"
                style={{ pointerEvents: "none" }}
              >
                {c.nome}
              </text>
            ))}

            {/* Águas rasas em volta da costa */}
            {true && (
              <g fill="none" stroke="#8FC3C6" strokeLinejoin="round">
                <path d={G(CONTORNO_EXTERNO)} strokeWidth={20.7 * Math.min(1.6, Math.max(0.25, zoom))} opacity="0.18" />
                <path d={G(CONTORNO_EXTERNO)} strokeWidth={10.8 * Math.min(1.6, Math.max(0.25, zoom))} opacity="0.35" />
              </g>
            )}

            {/* Lateral do continente, para dar volume */}

            {!detalhes && <path d={G(CONTORNO_EXTERNO)} fill="url(#grama)" stroke="#1E1B18" strokeWidth="2" />}
            {detalhes && (
            <>
            <g clipPath="url(#continente-reinos-clip)">
              <rect width="1000" height="700" fill="url(#grama)" />

              {/* Territórios e seleção */}
              <g id="camada-regioes">
                {REGIOES_REINOS.map((reg) => {
                  const selected = selectedRegion?.id === reg.id;
                  const hovered = hoveredId === reg.id;
                  return (
                    <path
                      key={reg.id}
                      id={`regiao-${reg.id}`}
                      d={G(CAMINHOS_REGIOES[reg.id])}
                      fill={modo === "politico" ? reg.corBase : "transparent"}
                      fillOpacity={selected ? 0.66 : hovered ? 0.58 : 0.45}
                      stroke={selected ? "#F5E6BE" : "none"}
                      strokeWidth={selected ? 3 : 0}
                      className="cursor-pointer transition-all duration-200"
                      onClick={() => selectRegion(reg)}
                      onMouseEnter={() => setHoveredId(reg.id)}
                      onMouseLeave={() => setHoveredId(null)}
                    />
                  );
                })}
              </g>

              {/* Camadas geográficas provisórias: refinaremos os traçados depois */}
                            <rect width="1000" height="700" fill="url(#terra)" mask="url(#manchas-terra)" opacity="0.85" style={{ pointerEvents: "none" }} />

              {/* Ducados: área clicável e divisas */}
              {REGIOES_REINOS.filter((reg) => mostrarDucados || reg.id === activeRegionId).map((reg) => (
                <g key={`areas-${reg.id}`}>
                  <clipPath id={`recorte-${reg.id}`}>
                    <path d={G(CAMINHOS_REGIOES[reg.id])} />
                  </clipPath>
                  {/* Recorta o círculo da capital: as divisas dos ducados param na borda dele */}
                  <mask id={`fora-capital-${reg.id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="700">
                    <rect width="1000" height="700" fill="white" />
                    <circle transform={T(CAPITAIS[reg.id].x, CAPITAIS[reg.id].y)} r="44" fill="black" />
                  </mask>
                  <g clipPath={`url(#recorte-${reg.id})`} mask={`url(#fora-capital-${reg.id})`}>
                    {DUCADOS[reg.id].map((ducado) => {
                      const area = ducado.nome;
                      return (
                      <polygon
                        key={ducado.nome}
                        points={G(areaDoDucado(ducado, DUCADOS[reg.id]))}
                        fill="#F5E6BE"
                        fillOpacity={
                          painelDucado?.nome === area ? 0.35 : hoveredId === area ? 0.18 : 0
                        }
                        stroke="#F2DFB5"
                        strokeWidth="0.7"
                        style={{ cursor: "pointer" }}
                        onClick={() => selectDucado(area, reg.nome)}
                        onMouseEnter={() => setHoveredId(area)}
                        onMouseLeave={() => setHoveredId(null)}
                      />
                      );
                    })}
                  </g>
                </g>
              ))}
              {/* Fronteiras compartilhadas entre regiões */}
              <g
                id="fronteiras-regionais"
                fill="none"
                stroke="#2B2723"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {FRONTEIRAS_INTERNAS.map((path, index) => (
                  <path key={index} d={G(path)} />
                ))}
              </g>

              {/* Relevo e águas: visíveis em qualquer zoom e sem bloquear cliques */}
              <g style={{ pointerEvents: "none" }}>
                <path d={G("M 118.2,385.4 L 120.8,384.5 L 124.0,383.4 L 127.5,381.6 L 131.0,379.0 L 134.7,376.1 L 139.1,373.7 L 143.9,371.5 L 148.4,368.6 L 152.1,364.2 L 155.6,359.3 L 159.8,355.4 L 164.8,353.9 L 170.3,354.7 L 175.3,356.3 L 179.6,357.3 L 183.7,356.9 L 187.9,356.2 L 192.1,356.4 L 196.3,358.0 L 200.4,359.8 L 204.6,360.4 L 209.2,359.1 L 214.2,356.7 L 219.1,355.2 L 223.5,355.7 L 227.4,358.1 L 231.0,360.9 L 234.8,362.8 L 238.7,363.8 L 242.5,365.1 L 245.6,367.8 L 247.8,371.8 L 249.9,376.1 L 252.7,379.1 L 256.8,380.2 L 261.8,380.0 L 266.5,379.8 L 270.4,380.7 L 273.8,382.7 L 277.2,384.5 L 281.1,385.0 L 285.0,384.0 L 288.8,383.0 L 292.8,383.4 L 297.4,385.2 L 302.6,387.1 L 307.7,387.5 L 312.0,385.6 L 315.7,382.1 L 319.4,378.7 L 323.6,376.4 L 328.2,374.8 L 332.6,373.0 L 336.5,370.0 L 340.3,366.1 L 344.3,362.7 L 349.0,361.2 L 354.6,361.7 L 360.6,362.8 L 366.5,363.1 L 371.9,361.7 L 376.9,359.2 L 381.9,357.1 L 387.3,356.2 L 392.6,356.1 L 397.4,355.4 L 401.8,353.2 L 406.1,349.7 L 410.6,346.8 L 415.3,346.2 L 419.4,348.3 L 422.4,352.0 L 425.2,355.4 L 428.3,358.0 L 431.9,360.6 L 434.8,364.1 L 436.7,368.7 L 438.2,373.8 L 440.6,378.3 L 444.7,381.3 L 450.3,382.5 L 455.9,383.0 L 460.6,384.0 L 464.7,386.0 L 468.7,388.1 L 473.2,389.3 L 478.0,388.9 L 482.7,388.1 L 487.4,388.4 L 492.3,390.5 L 497.4,393.5 L 502.4,395.6 L 507.1,395.6 L 511.6,393.8 L 516.1,391.6 L 520.6,390.7 L 524.9,391.3 L 529.0,392.5 L 533.4,392.9 L 538.4,392.3 L 543.6,391.8 L 548.4,392.9 L 552.3,396.3 L 555.6,401.0 L 558.8,405.4 L 562.5,408.3 L 566.8,409.8 L 571.1,411.1 L 574.7,413.3 L 577.6,416.3 L 580.2,419.0 L 583.4,420.4 L 587.6,420.5 L 592.0,420.9 L 595.3,422.5 L 596.5,425.7 L 596.1,429.5 L 595.5,433.2 L 595.9,436.3 L 597.3,439.1 L 598.6,442.0 L 598.6,445.5 L 597.8,449.5 L 597.7,453.4 L 599.5,456.7 L 603.4,458.7 L 607.9,460.1 L 611.4,461.8 L 613.3,464.4 L 614.1,467.8 L 615.0,471.0 L 616.8,473.6 L 619.3,476.0 L 621.1,478.7 L 621.5,482.4 L 620.8,486.9 L 620.4,491.3 L 621.6,494.8 L 624.8,497.1 L 628.8,498.9 L 632.4,501.2 L 634.7,504.4 L 636.4,508.1 L 638.7,511.7 L 642.1,514.6 L 646.0,517.4 L 649.1,520.6 L 650.4,525.0 L 650.3,530.4 L 650.3,536.0 L 651.7,540.7 L 654.8,544.2 L 658.6,547.1 L 662.2,550.2 L 665.0,553.9 L 667.8,557.7 L 671.5,560.5 L 676.3,561.9 L 681.6,562.4 L 686.4,563.5 L 689.8,566.3 L 692.0,570.7 L 693.9,575.4 L 696.5,579.3 L 699.8,582.0 L 703.4,584.5 L 706.3,587.7 L 708.3,591.9 L 710.2,596.4 L 713.5,600.1 L 718.4,602.6 L 724.5,604.4 L 730.2,606.7 L 734.5,610.4 L 737.0,615.5 L 739.5,620.5 L 742.4,624.7 L 745.6,628.3 L 748.4,631.7 L 750.6,635.1 L 752.4,638.0 L 754.4,640.0 L 765.6,630.0 L 763.7,628.1 L 761.8,625.3 L 759.6,622.0 L 756.7,618.7 L 753.5,615.1 L 750.4,610.9 L 747.9,605.9 L 745.2,600.9 L 740.9,597.2 L 735.0,594.8 L 728.8,593.0 L 723.7,590.4 L 720.2,586.6 L 718.0,581.9 L 715.6,577.5 L 712.4,574.1 L 708.5,571.4 L 704.9,568.6 L 702.2,564.7 L 700.2,560.0 L 697.9,555.7 L 694.6,553.0 L 689.9,552.0 L 684.7,551.8 L 680.1,550.7 L 676.7,548.3 L 674.3,544.9 L 671.8,541.6 L 668.5,539.0 L 664.8,536.5 L 661.9,533.3 L 660.6,528.9 L 660.8,523.6 L 660.9,518.4 L 659.6,514.2 L 656.5,511.0 L 652.5,508.4 L 649.1,505.5 L 646.7,502.0 L 644.9,498.2 L 642.4,494.9 L 638.8,492.6 L 634.6,490.8 L 631.4,488.5 L 630.1,485.1 L 630.5,480.7 L 631.1,476.3 L 630.7,472.6 L 628.8,470.0 L 626.3,467.7 L 624.4,465.2 L 623.4,462.0 L 622.6,458.8 L 620.7,456.2 L 617.2,454.6 L 612.7,453.5 L 609.0,451.8 L 607.3,449.0 L 607.5,445.5 L 608.3,441.7 L 608.2,438.4 L 606.9,435.4 L 605.3,432.4 L 604.7,429.0 L 605.0,424.9 L 605.0,420.6 L 603.4,416.9 L 599.5,414.6 L 594.4,413.7 L 589.7,413.0 L 585.9,411.4 L 582.9,408.5 L 579.7,405.3 L 575.7,403.0 L 571.2,401.7 L 566.6,400.1 L 562.6,397.2 L 559.1,392.7 L 555.6,388.0 L 551.5,384.6 L 546.4,383.5 L 541.0,384.0 L 535.7,384.6 L 530.9,384.2 L 526.2,383.0 L 521.3,382.4 L 516.3,383.3 L 511.5,385.5 L 506.7,387.5 L 501.9,387.5 L 496.9,385.5 L 491.9,382.6 L 487.2,380.6 L 482.8,380.4 L 478.5,381.3 L 474.3,381.7 L 470.5,380.8 L 467.2,378.9 L 464.0,377.4 L 460.0,376.9 L 454.8,376.9 L 449.6,376.0 L 445.6,373.3 L 443.3,369.0 L 441.7,363.9 L 439.7,359.2 L 436.5,355.7 L 432.6,352.8 L 428.8,349.9 L 425.4,346.1 L 421.5,342.2 L 416.4,339.9 L 410.9,340.5 L 405.8,343.5 L 401.0,347.1 L 396.3,349.5 L 391.1,350.3 L 385.6,350.5 L 380.2,351.5 L 375.0,353.7 L 370.0,356.3 L 364.7,357.8 L 358.8,357.6 L 352.8,356.5 L 347.4,356.1 L 342.7,357.6 L 338.6,361.1 L 334.7,365.2 L 330.7,368.3 L 326.2,370.3 L 321.6,371.9 L 317.5,374.3 L 313.9,377.8 L 310.3,381.2 L 306.1,383.2 L 301.3,382.8 L 296.4,380.9 L 292.0,379.1 L 288.5,378.7 L 285.2,379.8 L 281.7,380.9 L 278.3,380.6 L 275.2,379.0 L 272.1,377.2 L 268.4,376.4 L 263.7,376.8 L 258.8,377.1 L 254.6,376.1 L 251.7,373.1 L 249.6,368.8 L 247.2,364.8 L 243.8,362.1 L 239.8,360.8 L 235.7,359.8 L 231.8,357.9 L 228.1,355.2 L 224.2,352.9 L 219.7,352.4 L 214.8,354.0 L 209.7,356.4 L 205.0,357.8 L 200.7,357.3 L 196.5,355.5 L 192.2,354.0 L 187.8,353.8 L 183.5,354.7 L 179.3,355.1 L 174.9,354.3 L 169.7,352.7 L 164.1,352.1 L 159.0,353.8 L 154.8,357.7 L 151.3,362.8 L 147.6,367.2 L 143.1,370.2 L 138.4,372.4 L 134.0,374.9 L 130.3,377.9 L 126.8,380.6 L 123.4,382.4 L 120.2,383.6 L 117.8,384.6 Z")} fill="none" stroke="#C9B98C" strokeWidth="2.2" strokeLinejoin="round" opacity="0.8" />
                <path d={G("M 354.6,281.7 L 353.3,282.6 L 352.2,284.0 L 351.1,285.8 L 349.5,287.6 L 347.6,289.4 L 346.1,291.7 L 345.6,295.0 L 346.1,299.0 L 345.6,302.1 L 343.3,303.9 L 339.5,304.6 L 335.7,305.2 L 333.1,306.5 L 332.1,308.5 L 331.9,310.8 L 331.2,312.6 L 329.7,314.2 L 328.3,315.9 L 328.5,317.6 L 330.8,319.1 L 334.1,320.4 L 336.5,321.8 L 336.6,323.4 L 334.8,324.8 L 332.5,325.7 L 331.1,326.6 L 330.5,328.0 L 329.5,329.6 L 327.4,330.3 L 324.3,329.8 L 321.1,329.1 L 318.7,329.8 L 317.1,332.6 L 316.0,336.7 L 314.6,340.4 L 312.3,342.6 L 309.3,343.6 L 306.3,344.5 L 304.0,346.4 L 302.5,349.1 L 301.0,351.3 L 298.5,352.4 L 294.6,352.9 L 290.3,353.8 L 287.3,355.8 L 286.5,359.0 L 287.1,362.7 L 287.8,366.2 L 287.3,369.2 L 286.2,371.8 L 285.4,374.5 L 285.4,377.2 L 285.5,379.6 L 284.9,381.6 L 283.7,383.1 L 282.6,384.2 L 287.4,385.8 L 288.4,384.6 L 289.6,383.0 L 290.1,380.9 L 290.0,378.4 L 289.9,375.8 L 290.5,373.2 L 291.6,370.5 L 291.9,367.6 L 291.2,364.2 L 290.4,360.7 L 291.1,357.7 L 293.9,355.8 L 298.0,355.1 L 301.6,354.9 L 303.7,354.1 L 304.9,352.0 L 306.2,349.5 L 308.4,347.7 L 311.2,346.7 L 314.1,345.7 L 316.3,343.4 L 317.7,339.7 L 318.8,335.5 L 320.4,332.6 L 322.9,331.8 L 326.2,332.3 L 329.5,332.6 L 331.8,331.6 L 332.9,329.7 L 333.6,327.9 L 335.1,326.6 L 337.4,325.3 L 339.2,323.7 L 339.0,321.9 L 336.6,320.3 L 333.2,319.0 L 330.9,317.6 L 330.6,316.0 L 331.9,314.5 L 333.3,313.1 L 333.8,311.5 L 333.9,309.4 L 334.8,307.5 L 337.3,306.2 L 341.0,305.6 L 344.7,304.9 L 346.9,303.1 L 347.4,299.9 L 346.8,295.9 L 347.2,292.6 L 348.7,290.2 L 350.5,288.3 L 352.0,286.5 L 353.1,284.7 L 354.2,283.2 L 355.4,282.3 Z")} fill="none" stroke="#C9B98C" strokeWidth="2.2" strokeLinejoin="round" opacity="0.8" />
                <path d={G("M 594.7,324.6 L 593.4,325.3 L 591.9,326.1 L 589.9,327.0 L 587.9,328.3 L 586.3,330.6 L 584.9,333.7 L 583.3,336.4 L 580.5,337.5 L 576.4,336.7 L 572.3,335.9 L 569.0,336.6 L 566.8,338.6 L 565.1,341.1 L 563.1,343.1 L 560.4,344.4 L 557.8,346.0 L 556.5,348.6 L 556.8,352.3 L 558.0,356.4 L 558.4,359.8 L 556.9,362.1 L 553.9,363.5 L 550.8,364.8 L 548.6,366.5 L 547.5,368.7 L 546.4,370.8 L 544.3,372.0 L 541.4,372.1 L 538.7,372.0 L 537.4,373.0 L 537.6,375.5 L 538.6,378.8 L 538.9,381.8 L 538.1,383.3 L 536.2,383.3 L 534.5,383.4 L 533.4,384.1 L 532.5,385.0 L 531.5,385.5 L 530.2,385.4 L 529.0,385.5 L 528.4,386.1 L 531.6,389.9 L 532.0,389.4 L 533.0,389.3 L 534.2,389.3 L 535.2,388.7 L 536.0,387.7 L 537.1,387.0 L 538.9,386.8 L 540.8,386.6 L 541.6,384.9 L 541.3,381.8 L 540.4,378.3 L 540.2,375.7 L 541.5,374.5 L 544.3,374.4 L 547.2,374.1 L 549.3,372.7 L 550.4,370.5 L 551.4,368.2 L 553.5,366.4 L 556.6,365.1 L 559.5,363.6 L 560.9,361.3 L 560.4,357.8 L 559.1,353.8 L 558.6,350.1 L 559.8,347.5 L 562.2,346.0 L 564.7,344.7 L 566.5,342.8 L 568.1,340.3 L 570.2,338.2 L 573.4,337.5 L 577.5,338.2 L 581.5,339.0 L 584.1,337.8 L 585.7,335.0 L 587.0,331.9 L 588.6,329.5 L 590.6,328.1 L 592.5,327.2 L 594.0,326.2 L 595.3,325.4 Z")} fill="none" stroke="#C9B98C" strokeWidth="2.2" strokeLinejoin="round" opacity="0.8" />
                <path d={G("M 724.6,419.7 L 723.3,421.1 L 721.9,423.1 L 720.8,425.8 L 719.9,429.1 L 718.7,432.5 L 716.1,435.2 L 712.0,436.9 L 707.4,438.2 L 704.0,440.3 L 701.9,443.4 L 700.2,446.7 L 697.9,449.1 L 695.1,450.4 L 692.6,451.2 L 691.0,452.8 L 689.8,456.0 L 688.0,459.6 L 685.5,461.8 L 682.6,461.7 L 679.8,459.6 L 677.2,457.4 L 674.5,456.4 L 671.9,456.6 L 669.2,457.0 L 666.4,456.4 L 663.0,455.0 L 659.3,454.5 L 656.2,456.2 L 654.7,460.0 L 654.5,464.5 L 654.1,468.4 L 652.3,471.2 L 649.4,473.3 L 646.5,475.5 L 644.4,478.3 L 642.8,481.4 L 640.9,484.1 L 638.3,486.1 L 635.7,487.9 L 633.8,489.7 L 633.0,491.6 L 632.6,493.3 L 637.4,496.7 L 637.9,494.9 L 638.7,492.8 L 640.4,490.8 L 643.0,489.1 L 645.4,487.0 L 647.2,484.2 L 648.7,481.2 L 650.6,478.4 L 653.4,476.2 L 656.1,474.2 L 657.6,471.5 L 657.8,467.7 L 657.6,463.4 L 658.5,459.8 L 661.0,458.3 L 664.2,458.9 L 667.1,460.3 L 669.6,460.8 L 672.1,460.3 L 674.6,460.0 L 677.2,460.9 L 679.9,463.0 L 682.8,464.9 L 685.9,465.0 L 688.6,462.6 L 690.6,458.7 L 692.2,455.4 L 694.0,453.5 L 696.7,452.4 L 699.6,450.9 L 701.9,448.3 L 703.5,444.9 L 705.6,441.7 L 708.9,439.4 L 713.4,438.0 L 717.5,436.2 L 720.0,433.5 L 721.1,430.0 L 721.8,426.6 L 722.9,423.8 L 724.2,421.8 L 725.4,420.3 Z")} fill="none" stroke="#C9B98C" strokeWidth="2.2" strokeLinejoin="round" opacity="0.8" />
                <path d={G("M 118.2,385.4 L 120.8,384.5 L 124.0,383.4 L 127.5,381.6 L 131.0,379.0 L 134.7,376.1 L 139.1,373.7 L 143.9,371.5 L 148.4,368.6 L 152.1,364.2 L 155.6,359.3 L 159.8,355.4 L 164.8,353.9 L 170.3,354.7 L 175.3,356.3 L 179.6,357.3 L 183.7,356.9 L 187.9,356.2 L 192.1,356.4 L 196.3,358.0 L 200.4,359.8 L 204.6,360.4 L 209.2,359.1 L 214.2,356.7 L 219.1,355.2 L 223.5,355.7 L 227.4,358.1 L 231.0,360.9 L 234.8,362.8 L 238.7,363.8 L 242.5,365.1 L 245.6,367.8 L 247.8,371.8 L 249.9,376.1 L 252.7,379.1 L 256.8,380.2 L 261.8,380.0 L 266.5,379.8 L 270.4,380.7 L 273.8,382.7 L 277.2,384.5 L 281.1,385.0 L 285.0,384.0 L 288.8,383.0 L 292.8,383.4 L 297.4,385.2 L 302.6,387.1 L 307.7,387.5 L 312.0,385.6 L 315.7,382.1 L 319.4,378.7 L 323.6,376.4 L 328.2,374.8 L 332.6,373.0 L 336.5,370.0 L 340.3,366.1 L 344.3,362.7 L 349.0,361.2 L 354.6,361.7 L 360.6,362.8 L 366.5,363.1 L 371.9,361.7 L 376.9,359.2 L 381.9,357.1 L 387.3,356.2 L 392.6,356.1 L 397.4,355.4 L 401.8,353.2 L 406.1,349.7 L 410.6,346.8 L 415.3,346.2 L 419.4,348.3 L 422.4,352.0 L 425.2,355.4 L 428.3,358.0 L 431.9,360.6 L 434.8,364.1 L 436.7,368.7 L 438.2,373.8 L 440.6,378.3 L 444.7,381.3 L 450.3,382.5 L 455.9,383.0 L 460.6,384.0 L 464.7,386.0 L 468.7,388.1 L 473.2,389.3 L 478.0,388.9 L 482.7,388.1 L 487.4,388.4 L 492.3,390.5 L 497.4,393.5 L 502.4,395.6 L 507.1,395.6 L 511.6,393.8 L 516.1,391.6 L 520.6,390.7 L 524.9,391.3 L 529.0,392.5 L 533.4,392.9 L 538.4,392.3 L 543.6,391.8 L 548.4,392.9 L 552.3,396.3 L 555.6,401.0 L 558.8,405.4 L 562.5,408.3 L 566.8,409.8 L 571.1,411.1 L 574.7,413.3 L 577.6,416.3 L 580.2,419.0 L 583.4,420.4 L 587.6,420.5 L 592.0,420.9 L 595.3,422.5 L 596.5,425.7 L 596.1,429.5 L 595.5,433.2 L 595.9,436.3 L 597.3,439.1 L 598.6,442.0 L 598.6,445.5 L 597.8,449.5 L 597.7,453.4 L 599.5,456.7 L 603.4,458.7 L 607.9,460.1 L 611.4,461.8 L 613.3,464.4 L 614.1,467.8 L 615.0,471.0 L 616.8,473.6 L 619.3,476.0 L 621.1,478.7 L 621.5,482.4 L 620.8,486.9 L 620.4,491.3 L 621.6,494.8 L 624.8,497.1 L 628.8,498.9 L 632.4,501.2 L 634.7,504.4 L 636.4,508.1 L 638.7,511.7 L 642.1,514.6 L 646.0,517.4 L 649.1,520.6 L 650.4,525.0 L 650.3,530.4 L 650.3,536.0 L 651.7,540.7 L 654.8,544.2 L 658.6,547.1 L 662.2,550.2 L 665.0,553.9 L 667.8,557.7 L 671.5,560.5 L 676.3,561.9 L 681.6,562.4 L 686.4,563.5 L 689.8,566.3 L 692.0,570.7 L 693.9,575.4 L 696.5,579.3 L 699.8,582.0 L 703.4,584.5 L 706.3,587.7 L 708.3,591.9 L 710.2,596.4 L 713.5,600.1 L 718.4,602.6 L 724.5,604.4 L 730.2,606.7 L 734.5,610.4 L 737.0,615.5 L 739.5,620.5 L 742.4,624.7 L 745.6,628.3 L 748.4,631.7 L 750.6,635.1 L 752.4,638.0 L 754.4,640.0 L 765.6,630.0 L 763.7,628.1 L 761.8,625.3 L 759.6,622.0 L 756.7,618.7 L 753.5,615.1 L 750.4,610.9 L 747.9,605.9 L 745.2,600.9 L 740.9,597.2 L 735.0,594.8 L 728.8,593.0 L 723.7,590.4 L 720.2,586.6 L 718.0,581.9 L 715.6,577.5 L 712.4,574.1 L 708.5,571.4 L 704.9,568.6 L 702.2,564.7 L 700.2,560.0 L 697.9,555.7 L 694.6,553.0 L 689.9,552.0 L 684.7,551.8 L 680.1,550.7 L 676.7,548.3 L 674.3,544.9 L 671.8,541.6 L 668.5,539.0 L 664.8,536.5 L 661.9,533.3 L 660.6,528.9 L 660.8,523.6 L 660.9,518.4 L 659.6,514.2 L 656.5,511.0 L 652.5,508.4 L 649.1,505.5 L 646.7,502.0 L 644.9,498.2 L 642.4,494.9 L 638.8,492.6 L 634.6,490.8 L 631.4,488.5 L 630.1,485.1 L 630.5,480.7 L 631.1,476.3 L 630.7,472.6 L 628.8,470.0 L 626.3,467.7 L 624.4,465.2 L 623.4,462.0 L 622.6,458.8 L 620.7,456.2 L 617.2,454.6 L 612.7,453.5 L 609.0,451.8 L 607.3,449.0 L 607.5,445.5 L 608.3,441.7 L 608.2,438.4 L 606.9,435.4 L 605.3,432.4 L 604.7,429.0 L 605.0,424.9 L 605.0,420.6 L 603.4,416.9 L 599.5,414.6 L 594.4,413.7 L 589.7,413.0 L 585.9,411.4 L 582.9,408.5 L 579.7,405.3 L 575.7,403.0 L 571.2,401.7 L 566.6,400.1 L 562.6,397.2 L 559.1,392.7 L 555.6,388.0 L 551.5,384.6 L 546.4,383.5 L 541.0,384.0 L 535.7,384.6 L 530.9,384.2 L 526.2,383.0 L 521.3,382.4 L 516.3,383.3 L 511.5,385.5 L 506.7,387.5 L 501.9,387.5 L 496.9,385.5 L 491.9,382.6 L 487.2,380.6 L 482.8,380.4 L 478.5,381.3 L 474.3,381.7 L 470.5,380.8 L 467.2,378.9 L 464.0,377.4 L 460.0,376.9 L 454.8,376.9 L 449.6,376.0 L 445.6,373.3 L 443.3,369.0 L 441.7,363.9 L 439.7,359.2 L 436.5,355.7 L 432.6,352.8 L 428.8,349.9 L 425.4,346.1 L 421.5,342.2 L 416.4,339.9 L 410.9,340.5 L 405.8,343.5 L 401.0,347.1 L 396.3,349.5 L 391.1,350.3 L 385.6,350.5 L 380.2,351.5 L 375.0,353.7 L 370.0,356.3 L 364.7,357.8 L 358.8,357.6 L 352.8,356.5 L 347.4,356.1 L 342.7,357.6 L 338.6,361.1 L 334.7,365.2 L 330.7,368.3 L 326.2,370.3 L 321.6,371.9 L 317.5,374.3 L 313.9,377.8 L 310.3,381.2 L 306.1,383.2 L 301.3,382.8 L 296.4,380.9 L 292.0,379.1 L 288.5,378.7 L 285.2,379.8 L 281.7,380.9 L 278.3,380.6 L 275.2,379.0 L 272.1,377.2 L 268.4,376.4 L 263.7,376.8 L 258.8,377.1 L 254.6,376.1 L 251.7,373.1 L 249.6,368.8 L 247.2,364.8 L 243.8,362.1 L 239.8,360.8 L 235.7,359.8 L 231.8,357.9 L 228.1,355.2 L 224.2,352.9 L 219.7,352.4 L 214.8,354.0 L 209.7,356.4 L 205.0,357.8 L 200.7,357.3 L 196.5,355.5 L 192.2,354.0 L 187.8,353.8 L 183.5,354.7 L 179.3,355.1 L 174.9,354.3 L 169.7,352.7 L 164.1,352.1 L 159.0,353.8 L 154.8,357.7 L 151.3,362.8 L 147.6,367.2 L 143.1,370.2 L 138.4,372.4 L 134.0,374.9 L 130.3,377.9 L 126.8,380.6 L 123.4,382.4 L 120.2,383.6 L 117.8,384.6 Z")} fill="none" stroke="#4A6E7C" strokeWidth="0.7" strokeLinejoin="round" />
                <path d={G("M 354.6,281.7 L 353.3,282.6 L 352.2,284.0 L 351.1,285.8 L 349.5,287.6 L 347.6,289.4 L 346.1,291.7 L 345.6,295.0 L 346.1,299.0 L 345.6,302.1 L 343.3,303.9 L 339.5,304.6 L 335.7,305.2 L 333.1,306.5 L 332.1,308.5 L 331.9,310.8 L 331.2,312.6 L 329.7,314.2 L 328.3,315.9 L 328.5,317.6 L 330.8,319.1 L 334.1,320.4 L 336.5,321.8 L 336.6,323.4 L 334.8,324.8 L 332.5,325.7 L 331.1,326.6 L 330.5,328.0 L 329.5,329.6 L 327.4,330.3 L 324.3,329.8 L 321.1,329.1 L 318.7,329.8 L 317.1,332.6 L 316.0,336.7 L 314.6,340.4 L 312.3,342.6 L 309.3,343.6 L 306.3,344.5 L 304.0,346.4 L 302.5,349.1 L 301.0,351.3 L 298.5,352.4 L 294.6,352.9 L 290.3,353.8 L 287.3,355.8 L 286.5,359.0 L 287.1,362.7 L 287.8,366.2 L 287.3,369.2 L 286.2,371.8 L 285.4,374.5 L 285.4,377.2 L 285.5,379.6 L 284.9,381.6 L 283.7,383.1 L 282.6,384.2 L 287.4,385.8 L 288.4,384.6 L 289.6,383.0 L 290.1,380.9 L 290.0,378.4 L 289.9,375.8 L 290.5,373.2 L 291.6,370.5 L 291.9,367.6 L 291.2,364.2 L 290.4,360.7 L 291.1,357.7 L 293.9,355.8 L 298.0,355.1 L 301.6,354.9 L 303.7,354.1 L 304.9,352.0 L 306.2,349.5 L 308.4,347.7 L 311.2,346.7 L 314.1,345.7 L 316.3,343.4 L 317.7,339.7 L 318.8,335.5 L 320.4,332.6 L 322.9,331.8 L 326.2,332.3 L 329.5,332.6 L 331.8,331.6 L 332.9,329.7 L 333.6,327.9 L 335.1,326.6 L 337.4,325.3 L 339.2,323.7 L 339.0,321.9 L 336.6,320.3 L 333.2,319.0 L 330.9,317.6 L 330.6,316.0 L 331.9,314.5 L 333.3,313.1 L 333.8,311.5 L 333.9,309.4 L 334.8,307.5 L 337.3,306.2 L 341.0,305.6 L 344.7,304.9 L 346.9,303.1 L 347.4,299.9 L 346.8,295.9 L 347.2,292.6 L 348.7,290.2 L 350.5,288.3 L 352.0,286.5 L 353.1,284.7 L 354.2,283.2 L 355.4,282.3 Z")} fill="none" stroke="#4A6E7C" strokeWidth="0.7" strokeLinejoin="round" />
                <path d={G("M 594.7,324.6 L 593.4,325.3 L 591.9,326.1 L 589.9,327.0 L 587.9,328.3 L 586.3,330.6 L 584.9,333.7 L 583.3,336.4 L 580.5,337.5 L 576.4,336.7 L 572.3,335.9 L 569.0,336.6 L 566.8,338.6 L 565.1,341.1 L 563.1,343.1 L 560.4,344.4 L 557.8,346.0 L 556.5,348.6 L 556.8,352.3 L 558.0,356.4 L 558.4,359.8 L 556.9,362.1 L 553.9,363.5 L 550.8,364.8 L 548.6,366.5 L 547.5,368.7 L 546.4,370.8 L 544.3,372.0 L 541.4,372.1 L 538.7,372.0 L 537.4,373.0 L 537.6,375.5 L 538.6,378.8 L 538.9,381.8 L 538.1,383.3 L 536.2,383.3 L 534.5,383.4 L 533.4,384.1 L 532.5,385.0 L 531.5,385.5 L 530.2,385.4 L 529.0,385.5 L 528.4,386.1 L 531.6,389.9 L 532.0,389.4 L 533.0,389.3 L 534.2,389.3 L 535.2,388.7 L 536.0,387.7 L 537.1,387.0 L 538.9,386.8 L 540.8,386.6 L 541.6,384.9 L 541.3,381.8 L 540.4,378.3 L 540.2,375.7 L 541.5,374.5 L 544.3,374.4 L 547.2,374.1 L 549.3,372.7 L 550.4,370.5 L 551.4,368.2 L 553.5,366.4 L 556.6,365.1 L 559.5,363.6 L 560.9,361.3 L 560.4,357.8 L 559.1,353.8 L 558.6,350.1 L 559.8,347.5 L 562.2,346.0 L 564.7,344.7 L 566.5,342.8 L 568.1,340.3 L 570.2,338.2 L 573.4,337.5 L 577.5,338.2 L 581.5,339.0 L 584.1,337.8 L 585.7,335.0 L 587.0,331.9 L 588.6,329.5 L 590.6,328.1 L 592.5,327.2 L 594.0,326.2 L 595.3,325.4 Z")} fill="none" stroke="#4A6E7C" strokeWidth="0.7" strokeLinejoin="round" />
                <path d={G("M 724.6,419.7 L 723.3,421.1 L 721.9,423.1 L 720.8,425.8 L 719.9,429.1 L 718.7,432.5 L 716.1,435.2 L 712.0,436.9 L 707.4,438.2 L 704.0,440.3 L 701.9,443.4 L 700.2,446.7 L 697.9,449.1 L 695.1,450.4 L 692.6,451.2 L 691.0,452.8 L 689.8,456.0 L 688.0,459.6 L 685.5,461.8 L 682.6,461.7 L 679.8,459.6 L 677.2,457.4 L 674.5,456.4 L 671.9,456.6 L 669.2,457.0 L 666.4,456.4 L 663.0,455.0 L 659.3,454.5 L 656.2,456.2 L 654.7,460.0 L 654.5,464.5 L 654.1,468.4 L 652.3,471.2 L 649.4,473.3 L 646.5,475.5 L 644.4,478.3 L 642.8,481.4 L 640.9,484.1 L 638.3,486.1 L 635.7,487.9 L 633.8,489.7 L 633.0,491.6 L 632.6,493.3 L 637.4,496.7 L 637.9,494.9 L 638.7,492.8 L 640.4,490.8 L 643.0,489.1 L 645.4,487.0 L 647.2,484.2 L 648.7,481.2 L 650.6,478.4 L 653.4,476.2 L 656.1,474.2 L 657.6,471.5 L 657.8,467.7 L 657.6,463.4 L 658.5,459.8 L 661.0,458.3 L 664.2,458.9 L 667.1,460.3 L 669.6,460.8 L 672.1,460.3 L 674.6,460.0 L 677.2,460.9 L 679.9,463.0 L 682.8,464.9 L 685.9,465.0 L 688.6,462.6 L 690.6,458.7 L 692.2,455.4 L 694.0,453.5 L 696.7,452.4 L 699.6,450.9 L 701.9,448.3 L 703.5,444.9 L 705.6,441.7 L 708.9,439.4 L 713.4,438.0 L 717.5,436.2 L 720.0,433.5 L 721.1,430.0 L 721.8,426.6 L 722.9,423.8 L 724.2,421.8 L 725.4,420.3 Z")} fill="none" stroke="#4A6E7C" strokeWidth="0.7" strokeLinejoin="round" />
                <path d={G("M 118.2,385.4 L 120.8,384.5 L 124.0,383.4 L 127.5,381.6 L 131.0,379.0 L 134.7,376.1 L 139.1,373.7 L 143.9,371.5 L 148.4,368.6 L 152.1,364.2 L 155.6,359.3 L 159.8,355.4 L 164.8,353.9 L 170.3,354.7 L 175.3,356.3 L 179.6,357.3 L 183.7,356.9 L 187.9,356.2 L 192.1,356.4 L 196.3,358.0 L 200.4,359.8 L 204.6,360.4 L 209.2,359.1 L 214.2,356.7 L 219.1,355.2 L 223.5,355.7 L 227.4,358.1 L 231.0,360.9 L 234.8,362.8 L 238.7,363.8 L 242.5,365.1 L 245.6,367.8 L 247.8,371.8 L 249.9,376.1 L 252.7,379.1 L 256.8,380.2 L 261.8,380.0 L 266.5,379.8 L 270.4,380.7 L 273.8,382.7 L 277.2,384.5 L 281.1,385.0 L 285.0,384.0 L 288.8,383.0 L 292.8,383.4 L 297.4,385.2 L 302.6,387.1 L 307.7,387.5 L 312.0,385.6 L 315.7,382.1 L 319.4,378.7 L 323.6,376.4 L 328.2,374.8 L 332.6,373.0 L 336.5,370.0 L 340.3,366.1 L 344.3,362.7 L 349.0,361.2 L 354.6,361.7 L 360.6,362.8 L 366.5,363.1 L 371.9,361.7 L 376.9,359.2 L 381.9,357.1 L 387.3,356.2 L 392.6,356.1 L 397.4,355.4 L 401.8,353.2 L 406.1,349.7 L 410.6,346.8 L 415.3,346.2 L 419.4,348.3 L 422.4,352.0 L 425.2,355.4 L 428.3,358.0 L 431.9,360.6 L 434.8,364.1 L 436.7,368.7 L 438.2,373.8 L 440.6,378.3 L 444.7,381.3 L 450.3,382.5 L 455.9,383.0 L 460.6,384.0 L 464.7,386.0 L 468.7,388.1 L 473.2,389.3 L 478.0,388.9 L 482.7,388.1 L 487.4,388.4 L 492.3,390.5 L 497.4,393.5 L 502.4,395.6 L 507.1,395.6 L 511.6,393.8 L 516.1,391.6 L 520.6,390.7 L 524.9,391.3 L 529.0,392.5 L 533.4,392.9 L 538.4,392.3 L 543.6,391.8 L 548.4,392.9 L 552.3,396.3 L 555.6,401.0 L 558.8,405.4 L 562.5,408.3 L 566.8,409.8 L 571.1,411.1 L 574.7,413.3 L 577.6,416.3 L 580.2,419.0 L 583.4,420.4 L 587.6,420.5 L 592.0,420.9 L 595.3,422.5 L 596.5,425.7 L 596.1,429.5 L 595.5,433.2 L 595.9,436.3 L 597.3,439.1 L 598.6,442.0 L 598.6,445.5 L 597.8,449.5 L 597.7,453.4 L 599.5,456.7 L 603.4,458.7 L 607.9,460.1 L 611.4,461.8 L 613.3,464.4 L 614.1,467.8 L 615.0,471.0 L 616.8,473.6 L 619.3,476.0 L 621.1,478.7 L 621.5,482.4 L 620.8,486.9 L 620.4,491.3 L 621.6,494.8 L 624.8,497.1 L 628.8,498.9 L 632.4,501.2 L 634.7,504.4 L 636.4,508.1 L 638.7,511.7 L 642.1,514.6 L 646.0,517.4 L 649.1,520.6 L 650.4,525.0 L 650.3,530.4 L 650.3,536.0 L 651.7,540.7 L 654.8,544.2 L 658.6,547.1 L 662.2,550.2 L 665.0,553.9 L 667.8,557.7 L 671.5,560.5 L 676.3,561.9 L 681.6,562.4 L 686.4,563.5 L 689.8,566.3 L 692.0,570.7 L 693.9,575.4 L 696.5,579.3 L 699.8,582.0 L 703.4,584.5 L 706.3,587.7 L 708.3,591.9 L 710.2,596.4 L 713.5,600.1 L 718.4,602.6 L 724.5,604.4 L 730.2,606.7 L 734.5,610.4 L 737.0,615.5 L 739.5,620.5 L 742.4,624.7 L 745.6,628.3 L 748.4,631.7 L 750.6,635.1 L 752.4,638.0 L 754.4,640.0 L 765.6,630.0 L 763.7,628.1 L 761.8,625.3 L 759.6,622.0 L 756.7,618.7 L 753.5,615.1 L 750.4,610.9 L 747.9,605.9 L 745.2,600.9 L 740.9,597.2 L 735.0,594.8 L 728.8,593.0 L 723.7,590.4 L 720.2,586.6 L 718.0,581.9 L 715.6,577.5 L 712.4,574.1 L 708.5,571.4 L 704.9,568.6 L 702.2,564.7 L 700.2,560.0 L 697.9,555.7 L 694.6,553.0 L 689.9,552.0 L 684.7,551.8 L 680.1,550.7 L 676.7,548.3 L 674.3,544.9 L 671.8,541.6 L 668.5,539.0 L 664.8,536.5 L 661.9,533.3 L 660.6,528.9 L 660.8,523.6 L 660.9,518.4 L 659.6,514.2 L 656.5,511.0 L 652.5,508.4 L 649.1,505.5 L 646.7,502.0 L 644.9,498.2 L 642.4,494.9 L 638.8,492.6 L 634.6,490.8 L 631.4,488.5 L 630.1,485.1 L 630.5,480.7 L 631.1,476.3 L 630.7,472.6 L 628.8,470.0 L 626.3,467.7 L 624.4,465.2 L 623.4,462.0 L 622.6,458.8 L 620.7,456.2 L 617.2,454.6 L 612.7,453.5 L 609.0,451.8 L 607.3,449.0 L 607.5,445.5 L 608.3,441.7 L 608.2,438.4 L 606.9,435.4 L 605.3,432.4 L 604.7,429.0 L 605.0,424.9 L 605.0,420.6 L 603.4,416.9 L 599.5,414.6 L 594.4,413.7 L 589.7,413.0 L 585.9,411.4 L 582.9,408.5 L 579.7,405.3 L 575.7,403.0 L 571.2,401.7 L 566.6,400.1 L 562.6,397.2 L 559.1,392.7 L 555.6,388.0 L 551.5,384.6 L 546.4,383.5 L 541.0,384.0 L 535.7,384.6 L 530.9,384.2 L 526.2,383.0 L 521.3,382.4 L 516.3,383.3 L 511.5,385.5 L 506.7,387.5 L 501.9,387.5 L 496.9,385.5 L 491.9,382.6 L 487.2,380.6 L 482.8,380.4 L 478.5,381.3 L 474.3,381.7 L 470.5,380.8 L 467.2,378.9 L 464.0,377.4 L 460.0,376.9 L 454.8,376.9 L 449.6,376.0 L 445.6,373.3 L 443.3,369.0 L 441.7,363.9 L 439.7,359.2 L 436.5,355.7 L 432.6,352.8 L 428.8,349.9 L 425.4,346.1 L 421.5,342.2 L 416.4,339.9 L 410.9,340.5 L 405.8,343.5 L 401.0,347.1 L 396.3,349.5 L 391.1,350.3 L 385.6,350.5 L 380.2,351.5 L 375.0,353.7 L 370.0,356.3 L 364.7,357.8 L 358.8,357.6 L 352.8,356.5 L 347.4,356.1 L 342.7,357.6 L 338.6,361.1 L 334.7,365.2 L 330.7,368.3 L 326.2,370.3 L 321.6,371.9 L 317.5,374.3 L 313.9,377.8 L 310.3,381.2 L 306.1,383.2 L 301.3,382.8 L 296.4,380.9 L 292.0,379.1 L 288.5,378.7 L 285.2,379.8 L 281.7,380.9 L 278.3,380.6 L 275.2,379.0 L 272.1,377.2 L 268.4,376.4 L 263.7,376.8 L 258.8,377.1 L 254.6,376.1 L 251.7,373.1 L 249.6,368.8 L 247.2,364.8 L 243.8,362.1 L 239.8,360.8 L 235.7,359.8 L 231.8,357.9 L 228.1,355.2 L 224.2,352.9 L 219.7,352.4 L 214.8,354.0 L 209.7,356.4 L 205.0,357.8 L 200.7,357.3 L 196.5,355.5 L 192.2,354.0 L 187.8,353.8 L 183.5,354.7 L 179.3,355.1 L 174.9,354.3 L 169.7,352.7 L 164.1,352.1 L 159.0,353.8 L 154.8,357.7 L 151.3,362.8 L 147.6,367.2 L 143.1,370.2 L 138.4,372.4 L 134.0,374.9 L 130.3,377.9 L 126.8,380.6 L 123.4,382.4 L 120.2,383.6 L 117.8,384.6 Z")} fill="#7FA3B4" />
                <path d={G("M 354.6,281.7 L 353.3,282.6 L 352.2,284.0 L 351.1,285.8 L 349.5,287.6 L 347.6,289.4 L 346.1,291.7 L 345.6,295.0 L 346.1,299.0 L 345.6,302.1 L 343.3,303.9 L 339.5,304.6 L 335.7,305.2 L 333.1,306.5 L 332.1,308.5 L 331.9,310.8 L 331.2,312.6 L 329.7,314.2 L 328.3,315.9 L 328.5,317.6 L 330.8,319.1 L 334.1,320.4 L 336.5,321.8 L 336.6,323.4 L 334.8,324.8 L 332.5,325.7 L 331.1,326.6 L 330.5,328.0 L 329.5,329.6 L 327.4,330.3 L 324.3,329.8 L 321.1,329.1 L 318.7,329.8 L 317.1,332.6 L 316.0,336.7 L 314.6,340.4 L 312.3,342.6 L 309.3,343.6 L 306.3,344.5 L 304.0,346.4 L 302.5,349.1 L 301.0,351.3 L 298.5,352.4 L 294.6,352.9 L 290.3,353.8 L 287.3,355.8 L 286.5,359.0 L 287.1,362.7 L 287.8,366.2 L 287.3,369.2 L 286.2,371.8 L 285.4,374.5 L 285.4,377.2 L 285.5,379.6 L 284.9,381.6 L 283.7,383.1 L 282.6,384.2 L 287.4,385.8 L 288.4,384.6 L 289.6,383.0 L 290.1,380.9 L 290.0,378.4 L 289.9,375.8 L 290.5,373.2 L 291.6,370.5 L 291.9,367.6 L 291.2,364.2 L 290.4,360.7 L 291.1,357.7 L 293.9,355.8 L 298.0,355.1 L 301.6,354.9 L 303.7,354.1 L 304.9,352.0 L 306.2,349.5 L 308.4,347.7 L 311.2,346.7 L 314.1,345.7 L 316.3,343.4 L 317.7,339.7 L 318.8,335.5 L 320.4,332.6 L 322.9,331.8 L 326.2,332.3 L 329.5,332.6 L 331.8,331.6 L 332.9,329.7 L 333.6,327.9 L 335.1,326.6 L 337.4,325.3 L 339.2,323.7 L 339.0,321.9 L 336.6,320.3 L 333.2,319.0 L 330.9,317.6 L 330.6,316.0 L 331.9,314.5 L 333.3,313.1 L 333.8,311.5 L 333.9,309.4 L 334.8,307.5 L 337.3,306.2 L 341.0,305.6 L 344.7,304.9 L 346.9,303.1 L 347.4,299.9 L 346.8,295.9 L 347.2,292.6 L 348.7,290.2 L 350.5,288.3 L 352.0,286.5 L 353.1,284.7 L 354.2,283.2 L 355.4,282.3 Z")} fill="#7FA3B4" />
                <path d={G("M 594.7,324.6 L 593.4,325.3 L 591.9,326.1 L 589.9,327.0 L 587.9,328.3 L 586.3,330.6 L 584.9,333.7 L 583.3,336.4 L 580.5,337.5 L 576.4,336.7 L 572.3,335.9 L 569.0,336.6 L 566.8,338.6 L 565.1,341.1 L 563.1,343.1 L 560.4,344.4 L 557.8,346.0 L 556.5,348.6 L 556.8,352.3 L 558.0,356.4 L 558.4,359.8 L 556.9,362.1 L 553.9,363.5 L 550.8,364.8 L 548.6,366.5 L 547.5,368.7 L 546.4,370.8 L 544.3,372.0 L 541.4,372.1 L 538.7,372.0 L 537.4,373.0 L 537.6,375.5 L 538.6,378.8 L 538.9,381.8 L 538.1,383.3 L 536.2,383.3 L 534.5,383.4 L 533.4,384.1 L 532.5,385.0 L 531.5,385.5 L 530.2,385.4 L 529.0,385.5 L 528.4,386.1 L 531.6,389.9 L 532.0,389.4 L 533.0,389.3 L 534.2,389.3 L 535.2,388.7 L 536.0,387.7 L 537.1,387.0 L 538.9,386.8 L 540.8,386.6 L 541.6,384.9 L 541.3,381.8 L 540.4,378.3 L 540.2,375.7 L 541.5,374.5 L 544.3,374.4 L 547.2,374.1 L 549.3,372.7 L 550.4,370.5 L 551.4,368.2 L 553.5,366.4 L 556.6,365.1 L 559.5,363.6 L 560.9,361.3 L 560.4,357.8 L 559.1,353.8 L 558.6,350.1 L 559.8,347.5 L 562.2,346.0 L 564.7,344.7 L 566.5,342.8 L 568.1,340.3 L 570.2,338.2 L 573.4,337.5 L 577.5,338.2 L 581.5,339.0 L 584.1,337.8 L 585.7,335.0 L 587.0,331.9 L 588.6,329.5 L 590.6,328.1 L 592.5,327.2 L 594.0,326.2 L 595.3,325.4 Z")} fill="#7FA3B4" />
                <path d={G("M 724.6,419.7 L 723.3,421.1 L 721.9,423.1 L 720.8,425.8 L 719.9,429.1 L 718.7,432.5 L 716.1,435.2 L 712.0,436.9 L 707.4,438.2 L 704.0,440.3 L 701.9,443.4 L 700.2,446.7 L 697.9,449.1 L 695.1,450.4 L 692.6,451.2 L 691.0,452.8 L 689.8,456.0 L 688.0,459.6 L 685.5,461.8 L 682.6,461.7 L 679.8,459.6 L 677.2,457.4 L 674.5,456.4 L 671.9,456.6 L 669.2,457.0 L 666.4,456.4 L 663.0,455.0 L 659.3,454.5 L 656.2,456.2 L 654.7,460.0 L 654.5,464.5 L 654.1,468.4 L 652.3,471.2 L 649.4,473.3 L 646.5,475.5 L 644.4,478.3 L 642.8,481.4 L 640.9,484.1 L 638.3,486.1 L 635.7,487.9 L 633.8,489.7 L 633.0,491.6 L 632.6,493.3 L 637.4,496.7 L 637.9,494.9 L 638.7,492.8 L 640.4,490.8 L 643.0,489.1 L 645.4,487.0 L 647.2,484.2 L 648.7,481.2 L 650.6,478.4 L 653.4,476.2 L 656.1,474.2 L 657.6,471.5 L 657.8,467.7 L 657.6,463.4 L 658.5,459.8 L 661.0,458.3 L 664.2,458.9 L 667.1,460.3 L 669.6,460.8 L 672.1,460.3 L 674.6,460.0 L 677.2,460.9 L 679.9,463.0 L 682.8,464.9 L 685.9,465.0 L 688.6,462.6 L 690.6,458.7 L 692.2,455.4 L 694.0,453.5 L 696.7,452.4 L 699.6,450.9 L 701.9,448.3 L 703.5,444.9 L 705.6,441.7 L 708.9,439.4 L 713.4,438.0 L 717.5,436.2 L 720.0,433.5 L 721.1,430.0 L 721.8,426.6 L 722.9,423.8 L 724.2,421.8 L 725.4,420.3 Z")} fill="#7FA3B4" />
                <path d={G("M150 490 Q156 478 170 482 Q184 484 180 493 Q174 502 160 498 Q148 497 150 490 Z")} fill="#8FB0AE" stroke="#3F5F66" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d={G("M818 508 Q826 497 842 501 Q858 505 851 515 Q840 524 828 518 Q814 516 818 508 Z")} fill="#8FB0AE" stroke="#3F5F66" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
                {[...MONTANHAS].sort((a, b) => fundo(a[0], a[1]) - fundo(b[0], b[1])).map(([x, y, escala], i) => (
                  <use key={`pico-${i}`} href={`#monte${(x + y) % 3}`} transform={`${T(x, y)} scale(${escala})`} />
                ))}
              </g>

              {/* Nomes dos ducados no zoom intermediário */}
              {REGIOES_REINOS.filter((reg) => mostrarDucados || reg.id === activeRegionId).map((reg) => (
                  <g key={`ducados-${reg.id}`}>
                    {[...DUCADOS[reg.id]].sort((a, b) => fundo(a.x, a.y) - fundo(b.x, b.y)).map((ducado) => (
                      <g key={ducado.nome}>
                      <image
                        href={ducado.nome.startsWith("Margrave") ? imagemMargraviado : imagemCapitalDucado}
                        transform={T(ducado.x, ducado.y)}
                        x={ducado.nome.startsWith("Margrave") ? -20 : -24}
                        y={ducado.nome.startsWith("Margrave") ? -17 : -27}
                        width={ducado.nome.startsWith("Margrave") ? 40 : 48}
                        height={ducado.nome.startsWith("Margrave") ? 34 : 54}
                        style={{ cursor: "pointer" }}
                        onClick={() => selectDucado(ducado.nome, reg.nome)}
                      />
                      </g>
                    ))}
                  </g>
                ))}

              {/* Nomes das regiões */}
              {REGIOES_REINOS.filter((reg) => !mostrarDucados && reg.id !== activeRegionId).map((reg) => {
                const [x, y] = LABELS_REGIOES[reg.id];
                return (
                  <text
                    key={`label-${reg.id}`}
                    transform={T(x, y)}
                    textAnchor="middle"
                    fontSize={mostrarDucados ? 19 : 24}
                    fontFamily="Georgia, serif"
                    fontWeight="bold"
                    letterSpacing="1.5"
                    fill="#F2DFB5"
                    stroke="#29251F"
                    strokeWidth="4"
                    paintOrder="stroke"
                    className="cursor-pointer"
                    onClick={() => selectRegion(reg)}
                  >
                    {reg.nome}
                  </text>
                );
              })}

              {/* Florestas: clique para coletar madeira */}
              {/* Mapa político: só as concentrações de árvores, sem coleta */}
              {modo === "politico" && (
                <g style={{ pointerEvents: "none" }}>
                  {MATAS.map(([x, y]) => (
                    <g key={`mata-${x}-${y}`} transform={T(x, y)}>
                      {[[-12, -14], [2, -17], [15, -12], [-22, -5], [-7, -6], [8, -4], [23, -2], [-15, 5], [0, 4], [15, 8], [-6, 14], [7, 16]].map(([dx, dy]) => (
                        <use key={`${dx}-${dy}`} href={(dx + dy) % 3 === 0 ? "#pinheiro" : "#carvalho"} x={dx} y={dy} />
                      ))}
                    </g>
                  ))}
                </g>
              )}

              {modo === "recursos" && MATAS.map(([x, y]) => (
                <g
                  key={`floresta-${x}-${y}`}
                  transform={T(x, y)}
                  style={{ cursor: "pointer" }}
                  onClick={() => abrirColeta({ nome: "Floresta", x, y, coleta: "Serraria" })}
                >
                  <title>Floresta: coletar madeira</title>
                  <ArteDaColeta tipo="Serraria" semente={x} />
                </g>
              ))}

              {/* Jazidas de pedra e de ferro */}
              {modo === "recursos" && [...JAZIDAS_LIVRES].sort((a, b) => fundo(a.x, a.y) - fundo(b.x, b.y)).map(({ local, x, y }) => {
                  const ferro = local === "Minas de ferro";
                  return (
                    <g
                      key={`jazida-${x}-${y}`}
                      transform={T(x, y)}
                      style={{ cursor: "pointer" }}
                      onClick={() => abrirColeta({ nome: local, x, y, coleta: local })}
                    >
                      <title>{ferro ? "Mina de ferro: coletar minério" : "Pedreira: coletar pedra"}</title>
                      <ArteDaColeta tipo={local} semente={x} />
                    </g>
                  );
                })}

              {/* Capitais: só o contorno do território */}
              {REGIOES_REINOS.filter((reg) => mostrarDucados || reg.id === activeRegionId).map((reg) => (
                <g
                  key={`capital-${reg.id}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => selectDucado(`Capital de ${reg.nome}`, reg.nome)}
                >
                  <circle
                    transform={T(CAPITAIS[reg.id].x, CAPITAIS[reg.id].y)}
                    r="44"
                    fill="transparent"
                    stroke="#FFD97A"
                    strokeWidth="2"
                  />
                  <image
                    href={imagemCapital}
                    transform={T(CAPITAIS[reg.id].x, CAPITAIS[reg.id].y)}
                    x={-38}
                    y={-51}
                    width={76}
                    height={86}
                  />
                </g>
              ))}

              {/* Nomes dos ducados, por cima de florestas, montanhas e castelos */}
              {REGIOES_REINOS.filter((reg) => mostrarDucados || reg.id === activeRegionId).map((reg) => (
                <g key={`nomes-${reg.id}`}>
                  {DUCADOS[reg.id].map((ducado) => (
                    <g key={ducado.nome}>
                      <text
                        y={38}
                        transform={T(ducado.x, ducado.y)}
                        textAnchor="middle"
                        fontSize="12"
                        fontFamily="Georgia, serif"
                        fontWeight="bold"
                        fill="#F0E4C8"
                        stroke="#29251F"
                        strokeWidth="3"
                        paintOrder="stroke"
                        className="cursor-pointer"
                        onClick={() => selectDucado(ducado.nome, reg.nome)}
                      >
                        {ducado.nome}
                      </text>
                    </g>
                  ))}
                </g>
              ))}

              {/* Área reservada para os feudos, a integrar quando houver dados dos jogadores */}

            </g>

            <path d={G(CONTORNO_EXTERNO)} fill="none" stroke="#1E1B18" strokeWidth="2.2" strokeLinejoin="round" />
            </>
            )}
            {/* névoa no horizonte */}
            <g fill="none" stroke="#D9C3A0" style={{ pointerEvents: "none" }} opacity={perto}>
              <path d={DISCO} strokeWidth="60" opacity="0.18" />
              <path d={DISCO} strokeWidth="22" opacity="0.35" />
            </g>

            {/* Boneco de viagem, no lugar onde o jogador está */}
            {rota && <LinhaDaRota d={G(caminhoDaRota(local, rota.destino))} />}
            {rota && <BandeiraDoDestino transform={T(rota.destino.x, rota.destino.y)} nome={rota.destino.nome} />}
            <AlcanceDoViajante transform={T(local.x, local.y)} />
            {/* o boneco balança enquanto anda */}
            <g>
              {rota && <animateTransform attributeName="transform" type="translate" values="0 0; 0 -4; 0 0" dur="0.6s" repeatCount="indefinite" />}
              <MarcadorDoViajante transform={T(local.x, local.y)} resta={restante} />
            </g>
            </g>
          </g>
        </svg>
      </div>

      <RelogioDoJogo />
      {restante && (
        <div role="status" style={{ position: 'fixed', left: '50%', bottom: 12, transform: 'translateX(-50%)', zIndex: 25, display: 'flex', gap: 10, alignItems: 'center', whiteSpace: 'nowrap', padding: '8px 12px', borderRadius: 8, background: '#3B2313', border: '1px solid #D4AF6A', color: '#F3DFB6', fontSize: 13 }}>
          🚶 Viajando: {restante}
          <button type="button" onClick={cancelar} style={{ background: '#806039', color: '#FFF0CF', border: '1px solid #D6B36A', borderRadius: 6, padding: '4px 10px', cursor: 'pointer' }}>Cancelar</button>
        </div>
      )}
      <CalculadoraDeDistancia lugares={LUGARES} atual={local} />
      {areaDeColeta && (
        <PainelDeColeta
          atual={local}
          area={areaDeColeta}
          viajar={viajar}
          coletar={() => {
            onColetar?.(areaDeColeta.coleta);
          }}
          fechar={() => setAreaDeColeta(null)}
        />
      )}

      {/* Informações da região ou do ducado */}
      {(painelRegiao || painelDucado) && (
        <section
          style={{
            position: "absolute", left: 12, right: 76, bottom: 56, maxWidth: 360, zIndex: 25,
            background: "#202A2B", border: "1px solid #9B875E", borderRadius: 8,
            padding: 12, fontFamily: "Georgia, serif",
          }}
        >
          <button
            type="button"
            onClick={() => {
              setPainelRegiao(null);
              setPainelDucado(null);
              setRegiaoAberta(null);
            }}
            style={{ float: "right", background: "none", border: "none", color: "inherit", fontSize: 20, cursor: "pointer" }}
            aria-label="Fechar painel"
          >
            ×
          </button>
          <strong style={{ color: "#E4C990" }}>{painelDucado?.nome ?? painelRegiao?.nome}</strong>
          <div style={{ fontSize: 13 }}>
            {painelDucado
              ? painelDucado.nome.startsWith("Capital")
                ? REINOS_DIVIDIDOS.some((r) => r.reino === painelDucado.regiao)
                  ? tituloDe(painelDucado.regiao)
                  : "Território da capital, separado dos ducados"
                : REINOS_DIVIDIDOS.some((r) => r.reino === painelDucado.regiao)
                ? painelDucado.nome.startsWith("Margrave")
                  ? `Grande Marquesado de ${painelDucado.regiao}`
                  : tituloDe(painelDucado.regiao)
                : `Ducado de ${painelDucado.regiao}`
              : `Posição: ${painelRegiao?.posicao}. Clique em um ducado ou na capital.`}
          </div>
          {destino && <OpcoesDeViagem atual={local} destino={destino} viajar={viajar} />}
          {/* BOTÃO ENTRAR NA CAPITAL: só quando o boneco está lá */}
          {painelDucado && (
            <button
              type="button"
              disabled={!estaNoDestino}
              onClick={() => {
                setAbaAtiva(null);
                setCapitalAberta({
                  nome: painelDucado.nome.startsWith("Capital")
                    ? painelDucado.nome
                    : `Capital de ${painelDucado.nome}`,
                  regiao: painelDucado.regiao,
                });
              }}
              style={{
                marginTop: 10, background: "#806039", color: "#FFF0CF", border: "1px solid #D6B36A",
                borderRadius: 6, padding: "8px 22px", fontFamily: "Georgia, serif", letterSpacing: 2, cursor: estaNoDestino ? "pointer" : "not-allowed", opacity: estaNoDestino ? 1 : 0.5,
              }}
            >
              {estaNoDestino ? "ENTRAR" : "🔒 ENTRAR"}
            </button>
          )}
        </section>
      )}

      <nav
      style={{
       position: "absolute",
       bottom: 0,
       left: 0,
       right: 0,
       zIndex: 20,
       display: "flex",
       flexDirection: "row",
       alignItems: "center",
       justifyContent: "space-around",
       backgroundColor: "rgba(75, 43, 21, 0.95)",
       borderTop: "1px solid #8E6A3A",
       padding: "10px 8px",
       color: "#F3DFB6",
       fontSize: "12px",
              }}
              >
       <button type="button" onClick={() => abrirAba("Perfil")} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
         Perfil
       </button>
       <button type="button" onClick={() => abrirAba("Bolsa")} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
          Bolsa
       </button>
       <button type="button" style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
         Jornal                                       
       </button>
       <button type="button" style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
         Cartas
       </button>
       <button type="button" style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
           Chat
       </button>
      </nav>

            <aside
      style={{
        position: "absolute",
        top: "56px",
        left: "8px",
        zIndex: 20,
        width: "68px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        backgroundColor: "rgba(75, 43, 21, 0.92)",
        border: "1px solid #8E6A3A",
        borderRadius: "12px",
        padding: "6px 4px", 
        color: "#F3DFB6",
        fontSize: "10px",
             }}
             >
         <Alavanca aoMover={girar} />
         <button
        type="button"
        onClick={() => setMenuAberto((atual) => !atual)}
        aria-label={menuAberto ? "Recolher menu" : "Abrir menu"}
        style={{
        width: "100%",
        background: "none",
        border: "none",
        color:"#D4AF6A",
        cursor: "pointer",
        fontSize: "14px",
              }}
              >                                   
       {menuAberto ? "⌃" : "⌄"}
       </button>
       {menuAberto && (                       
        <>
         <button                                                                                                                                                                                                                                  
        type="button"
        style={{
         display: "flex",
         flexDirection: "column",
         alignItems: "center",
         gap:"2px",                                                                                                                                                                                                                                                                 
         background: "none",                                                                                                                                                                                                                                                                                                                                             
         border: "none",                                                                                                                                                                                                                                                                                                                                                               
         color: "inherit",                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
         cursor: "pointer",                                                                                                                                                                                                                                                                                                                                                                                                                                
         fontSize: "10px",
                                                                                                                                                                                                                                                                                                                                                                                                                                                          
        }}                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
        >                                                                                                                                                                                                                                                                 
         <span style={{ fontSize: "18px" }}>🔭</span>
         <span>Explorar</span>
          </button>
          <button
          type="button"
          aria-pressed={modo === "recursos"}
          onClick={() => {
            setAbaAtiva(null);
            setModo((atual) => (atual === "politico" ? "recursos" : "politico"));
          }}
          style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "2px",
          
          border: "none",
          color: "inherit",
          fontSize: "10px",
            borderRadius: 6,
            backgroundColor: modo === "recursos" ? "#873D2B" : "transparent",
          }}
    >
 <span style={{ fontSize: "18px" }}>🌾</span>
 <span>Recursos</span>
 </button>
 <button
  type="button"
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2px",
    background: "none",
    border: "none",
    color: "inherit",
    cursor: "pointer",
    fontSize: "10px",
      }}
     >
  <span style={{ fontSize: "18px" }}>⚙️</span>
  <span>Definições</span>
  </button>
   </>
    )}
    </aside>
    <button 
    type="button" 
    aria-label="Ação rápida"
    onClick={() => abrirAba("Ação rápida")}
    style={{
      position: "absolute",
      bottom:"56px",
      right: "12px",
      zIndex: 20,
      width: "52px",
      height: "52px",
      borderRadius:"9999px",
      backgroundColor:"#3B2313",
      border:"2px solid #D4AF6A",
      color: "#F3DFB6",
      fontSize: "24px",
      fontWeight: "bold",
      cursor: "pointer",
    }}>
    +
    </button>
      {AbaAtiva && (
        <section
          style={{
            // a Bolsa ocupa a tela toda, como a interface da capital
            ...(AbaAtiva === 'Bolsa'
              ? { position: 'fixed', inset: 0, zIndex: 1000, background: '#2D1A0E' }
              : {
                  position: 'absolute', top: 56, bottom: 56, left: 86, right: 12, maxWidth: 520, zIndex: 30,
                  background: 'rgba(45, 26, 14, 0.97)', border: '1px solid #B08A47', borderRadius: 10,
                }),
            overflowY: 'auto', boxSizing: 'border-box', padding: 14, color: '#F3DFB6', fontFamily: 'Georgia, serif',
          }}
        >
          <button
            type="button"
            onClick={() => setAbaAtiva(null)}
            aria-label="Fechar janela"
            style={{ float: 'right', background: 'none', border: 'none', color: '#D4AF6A', fontSize: 22, cursor: 'pointer' }}
          >
            ×
          </button>
          <div style={{ maxWidth: 960, margin: '0 auto' }}>
            <h2 style={{ marginTop: 0, fontSize: 18 }}>{AbaAtiva}</h2>
            {paineis[AbaAtiva] ?? <p>Em breve.</p>}
          </div>
        </section>
      )}

      {/* INTERFACE DA CAPITAL */}
      {capitalAberta && (
        <section
          aria-label={capitalAberta.nome}
          style={{
            position: "absolute", inset: 0, zIndex: 40, overflowY: "auto", boxSizing: "border-box",
            background: "#1B2A1F", color: "#F3DFB6", fontFamily: "Georgia, serif", padding: 16,
          }}
        >
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            <button
              type="button"
              onClick={() => setCapitalAberta(null)}
              style={{
                background: "#3B2313", color: "#F3DFB6", border: "1px solid #D4AF6A",
                borderRadius: 6, padding: "10px 16px", cursor: "pointer",
              }}
            >
              ← Voltar ao mapa
            </button>
            <h2 style={{ color: "#E4C990", fontSize: 26, letterSpacing: 2, margin: "18px 0 4px" }}>
              {capitalAberta.nome}
            </h2>
            <p style={{ margin: "0 0 18px", color: "#C5B38E", fontSize: 14 }}>Região de {capitalAberta.regiao}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
              {CONSTRUCOES_DA_CAPITAL.map(([nome, descricao]) => {
                const chave = `${capitalAberta.nome}|${nome}`;
                const nivel = Math.max(niveis[chave] ?? 0, NIVEL_INICIAL[nome] ?? 0);
                const pronta = nivel >= 1 ? IMAGENS_NIVEL_1[nome] : undefined;
                return (
                  <div
                    key={nome}
                    style={{
                      background: "#2D1A0E", borderRadius: 8, padding: 12, textAlign: "center",
                      border: pronta ? "2px solid #D4AF6A" : "2px dashed #B08A47",
                    }}
                  >
                    <img
                      src={pronta ?? imagemCanteiro}
                      alt={pronta ? nome : `${nome}: canteiro de obras`}
                      style={{ width: "100%", height: 130, objectFit: "contain" }}
                    />
                    <strong style={{ display: "block", fontSize: 18, margin: "6px 0 2px" }}>{nome}</strong>
                    <div style={{ fontSize: 12, color: "#D4AF6A" }}>Nível {nivel}</div>
                    <p style={{ margin: "4px 0 8px", fontSize: 13, color: "#C5B38E" }}>{descricao}</p>
                    <button
                      type="button"
                      onClick={() => (nivel >= 1 ? setDentro(nome) : setCanteiro(nome))}
                      style={{
                        display: "block", width: "100%", background: nivel >= 1 ? "#4F6B35" : "#873D2B",
                        color: "#FFF0CF", border: "1px solid #D6B36A", borderRadius: 6, padding: "8px 10px", cursor: "pointer",
                      }}
                    >
                      {nivel >= 1 ? "Entrar" : "Conferir canteiro"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      {/* LOJA */}
      {lojaAberta && (
        <div
          role="dialog"
          aria-label="Loja"
          onClick={() => setLojaAberta(false)}
          style={{ position: "absolute", inset: 0, zIndex: 60, background: "rgba(0,0,0,0.7)", display: "grid", placeItems: "center", padding: 16 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%", maxWidth: 520, maxHeight: "90vh", overflowY: "auto", boxSizing: "border-box",
              background: "#2D1A0E", border: "2px solid #B08A47", borderRadius: 10, padding: 16,
              color: "#F3DFB6", fontFamily: "Georgia, serif",
            }}
          >
            <h2 style={{ margin: "0 0 6px" }}>Loja</h2>
            <p style={{ margin: "0 0 10px" }}>
              <Saldo cobres={cobres} /> <Rubi /> {rubius}
            </p>
            <p style={{ fontSize: 13, color: "#E8A08A" }}>Loja em teste: nenhuma cobrança é feita.</p>

            <h3>Comprar Rubius</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8 }}>
              {PACOTES_DE_RUBIUS.map((pacote, indice) => (
                <button
                  key={pacote.nome}
                  type="button"
                  onClick={async () => {
                    if (await comprarTeste(indice + 1)) setAvisoLoja(`Teste: ${pacote.rubius + pacote.bonus} Rubius adicionados.`);
                    else setAvisoLoja("Não foi possível comprar.");
                  }}
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "10px 6px",
                    background: "linear-gradient(#3B1F55, #2D1A0E)", border: "2px solid #B08A47", borderRadius: 10,
                    color: "#F3DFB6", fontFamily: "Georgia, serif", cursor: "pointer",
                  }}
                >
                  <img src={pacote.imagem} alt="" style={{ width: "100%", height: 110, objectFit: "contain" }} />
                  <strong style={{ fontSize: 14 }}>{pacote.nome}</strong>
                  <span><Rubi /> {pacote.rubius}{pacote.bonus > 0 && <span style={{ color: "#A9D18E" }}> +{pacote.bonus} bônus</span>}</span>
                  <span style={{ marginTop: "auto", background: "#806039", borderRadius: 6, padding: "6px 10px" }}>{pacote.preco}</span>
                </button>
              ))}
            </div>

            <h3>Câmbio real</h3>
            <p style={{ margin: "0 0 8px" }}>
              <img src={moedaDobrao} alt="Dobrão" style={{ width: 22, height: 22, verticalAlign: "middle" }} /> 1 dobrão = <Rubi /> {RUBIUS_POR_DOBRAO}
            </p>
            <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              Quantidade de dobrões
              <input
                type="number"
                min={1}
                step={1}
                value={quantosDobroes}
                onChange={(e) => setQuantosDobroes(Math.max(1, Math.floor(Number(e.target.value)) || 1))}
                style={{ width: 80, padding: 6, borderRadius: 6, border: "1px solid #D6B36A", background: "#20140C", color: "#F3DFB6" }}
              />
            </label>
            <div aria-live="polite" style={{ border: "1px dashed #B08A47", borderRadius: 8, padding: 10, marginBottom: 8, textAlign: "center" }}>
              <Rubi /> {quantosDobroes * RUBIUS_POR_DOBRAO} →{" "}
              <img src={moedaDobrao} alt="Dobrão" style={{ width: 22, height: 22, verticalAlign: "middle" }} />{" "}
              <strong>{quantosDobroes} {quantosDobroes === 1 ? "dobrão" : "dobrões"}</strong>
              <div style={{ fontSize: 12, color: "#D4AF6A" }}>
                Com seus Rubius dá para receber até {Math.floor(rubius / RUBIUS_POR_DOBRAO)}
              </div>
            </div>
            {[
              {
                texto: `Trocar ${quantosDobroes * RUBIUS_POR_DOBRAO} Rubius por ${quantosDobroes} ${quantosDobroes === 1 ? "dobrão" : "dobrões"}`,
                pode: rubius >= quantosDobroes * RUBIUS_POR_DOBRAO,
                aviso: `Você recebeu ${quantosDobroes} ${quantosDobroes === 1 ? "dobrão" : "dobrões"}.`,
                trocar: () => cambiar(quantosDobroes, false),
              },
              {
                texto: `Trocar ${quantosDobroes} ${quantosDobroes === 1 ? "dobrão" : "dobrões"} por ${quantosDobroes * RUBIUS_POR_DOBRAO} Rubius`,
                pode: cobres >= quantosDobroes * COBRES_POR_DOBRAO,
                aviso: `Você recebeu ${quantosDobroes * RUBIUS_POR_DOBRAO} Rubius.`,
                trocar: () => cambiar(quantosDobroes, true),
              },
            ].map((troca) => (
              <button
                key={troca.texto}
                type="button"
                disabled={!troca.pode}
                onClick={async () => {
                  if (!troca.pode) return;
                  setAvisoLoja((await troca.trocar()) ? troca.aviso : "Não foi possível trocar.");
                }}
                style={{
                  display: "block", width: "100%", marginBottom: 6, background: "#806039", color: "#FFF0CF",
                  border: "1px solid #D6B36A", borderRadius: 6, padding: 10, cursor: "pointer", opacity: troca.pode ? 1 : 0.5,
                }}
              >
                {troca.texto}
              </button>
            ))}

            <p aria-live="polite" style={{ color: "#A9D18E" }}>{avisoLoja}</p>
            <button
              type="button"
              onClick={() => setLojaAberta(false)}
              style={{ width: "100%", background: "#806039", color: "#FFF0CF", border: "1px solid #D6B36A", borderRadius: 6, padding: 10, cursor: "pointer" }}
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {/* Interior da construção: a interface de cada uma entra aqui */}
      {capitalAberta && dentro && (
        <div
          role="dialog"
          aria-label={dentro}
          style={{
            position: "absolute", inset: 0, zIndex: 50, overflowY: "auto", background: "#20140C",
            color: "#F3DFB6", fontFamily: "Georgia, serif", textAlign: "center", padding: 16,
          }}
        >
          <h2>{dentro}</h2>
          <p style={{ color: "#D4AF6A" }}>{capitalAberta.nome}</p>
          <img src={IMAGENS_NIVEL_1[dentro] ?? imagemCanteiro} alt={dentro} style={{ width: "100%", maxWidth: 420, maxHeight: 300, objectFit: "contain" }} />
          {dentro === "Prefeitura" ? (
            <Prefeitura capital={capitalAberta.nome} />
          ) : dentro === "Mercado" && onDoar && onReceber ? (
            <Mercado
              capital={capitalAberta.nome}
              estoque={(estoque ?? {}) as Record<string, unknown>}
              cobres={cobres}
              retirar={onDoar}
              receber={onReceber}
              atualizarSaldo={atualizar}
            />
          ) : (
            <p>Interface em preparação.</p>
          )}
          <button
            type="button"
            onClick={() => setDentro(null)}
            style={{ background: "#806039", color: "#FFF0CF", border: "1px solid #D6B36A", borderRadius: 6, padding: "10px 24px", cursor: "pointer" }}
          >
            Voltar
          </button>
        </div>
      )}

      {/* Canteiro: doações para o próximo nível */}
      {capitalAberta && canteiro && !(niveis[`${capitalAberta.nome}|${canteiro}`] >= 1) && (() => {
        const chave = `${capitalAberta.nome}|${canteiro}`;
        const nivel = Math.max(niveis[chave] ?? 0, NIVEL_INICIAL[canteiro] ?? 0);
        const tabela = CUSTOS[canteiro];
        const entregue = (mat: Material) => doado[`${chave}|${mat}`] ?? 0;

        async function doar(mat: Material) {
          if (!tabela || !onDoar || nivel >= 1) return;
          const qtd = Math.min(noInventario(mat), tabela[mat] - entregue(mat));
          if (qtd <= 0) return;
          // só retira do inventário depois que o servidor confirmar o pagamento
          if (!(await pagarDoacao(mat, qtd))) return;
          onDoar(ITEM_DO_INVENTARIO[mat], qtd);
          const completou = MATERIAIS.every((x) => entregue(x) + (x === mat ? qtd : 0) >= tabela[x]);
          setDoado((d) => {
            const novo = { ...d, [`${chave}|${mat}`]: entregue(mat) + qtd };
            if (completou) MATERIAIS.forEach((x) => delete novo[`${chave}|${x}`]);
            return novo;
          });
          if (completou) setNiveis((n) => ({ ...n, [chave]: nivel + 1 }));
        }

        const botao = {
          background: "#806039", color: "#FFF0CF", border: "1px solid #D6B36A",
          borderRadius: 6, padding: "8px 10px", cursor: "pointer",
        };
        return (
          <div
            role="dialog"
            aria-label={`Canteiro: ${canteiro}`}
            onClick={() => setCanteiro(null)}
            style={{ position: "absolute", inset: 0, zIndex: 50, background: "rgba(0,0,0,0.7)", display: "grid", placeItems: "center", padding: 16 }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%", maxWidth: 400, maxHeight: "90vh", overflowY: "auto", boxSizing: "border-box",
                background: "#2D1A0E", border: "2px solid #B08A47", borderRadius: 10, padding: 16,
                color: "#F3DFB6", fontFamily: "Georgia, serif",
              }}
            >
              <img src={imagemCanteiro} alt="Canteiro de obras" style={{ width: "100%", height: 140, objectFit: "contain" }} />
              <h3 style={{ margin: "8px 0 2px" }}>{canteiro}</h3>
              <p style={{ margin: "0 0 10px", fontSize: 13, color: "#D4AF6A" }}>
                Nível {nivel} → nível {nivel + 1} · Seu saldo: <Saldo cobres={cobres} />
              </p>
              {!tabela && <p>Custo ainda não definido.</p>}
              {tabela && MATERIAIS.map((mat) => {
                const falta = tabela[mat] - entregue(mat);
                return (
                  <div key={mat} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>{NOMES[mat]} ({PAGAMENTO[mat]} cobres/un.)</span>
                      <span>{entregue(mat)} / {tabela[mat]}</span>
                    </div>
                    <progress max={tabela[mat]} value={entregue(mat)} style={{ width: "100%" }} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12 }}>
                      <span>{falta > 0 ? `Faltam ${falta} · você tem ${noInventario(mat)}` : "Completo"}</span>
                      {falta > 0 && (
                        <button type="button" style={botao} disabled={!onDoar || !noInventario(mat)} onClick={() => doar(mat)}>
                          Doar {Math.min(noInventario(mat), falta)}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              <button type="button" style={{ ...botao, width: "100%" }} onClick={() => setCanteiro(null)}>
                Fechar
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

// Lugares para onde o boneco pode viajar
const LUGARES: Lugar[] = [
  ...REGIOES_REINOS.map((reg) => ({ nome: `Capital de ${reg.nome}`, ...CAPITAIS[reg.id] })),
  ...Object.values(DUCADOS).flat(),
  ...ASTRAL.divididos.flatMap(({ capital, ducados }) => [capital, ...ducados]),
];

export default MundoReinos;
