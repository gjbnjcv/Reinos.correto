import React, { useMemo, useRef, useState } from "react";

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
};

export const REGIOES_REINOS: RegiaoInfo[] = [
  { id: "ferrinte", nome: "Ferrinte", posicao: "Norte", corBase: "#812F35" },
  { id: "islav", nome: "Islav", posicao: "Oeste", corBase: "#315C43" },
  { id: "fjordan", nome: "Fjordan", posicao: "Leste", corBase: "#987447" },
  { id: "maurisia", nome: "Maurísia", posicao: "Centro", corBase: "#244C78" },
  { id: "tyros", nome: "Tyros", posicao: "Sudeste", corBase: "#94702C" },
];

const CONTORNO_EXTERNO =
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

const FRONTEIRAS_INTERNAS = [
  "M 224.6,137.9 L 242.6,176.9 L 276.4,205.2 L 292.8,245.3 L 320.0,278.2",
  "M 779.3,191.3 L 725.5,210.2 L 667.9,212.6 L 614.6,233.5 L 558.8,243.6",
  "M 775.4,509.3 L 748.9,484.8 L 713.7,473.6 L 688.8,446.5 L 656.3,431.1",
  "M 348.6,497.3 L 347.0,494.8",
  "M 320.0,278.2 L 366.9,265.3 L 416.7,272.3 L 462.7,253.5 L 511.7,255.5 L 558.8,243.6",
  "M 558.8,243.6 L 572.1,284.4 L 602.2,316.3 L 612.0,358.9 L 639.4,392.2 L 656.3,431.1",
  "M 656.3,431.1 L 595.4,448.7 L 531.2,449.7 L 471.9,475.2 L 408.0,478.2 L 347.0,494.8",
  "M 347.0,494.8 L 347.6,450.8 L 329.3,409.0 L 334.8,364.3 L 320.4,322.1 L 320.0,278.2",
];
const FRONTEIRAS_DUCADOS: Record<string, string[]> = {
    ferrinte: [
    "M 412,95 Q 408,185 415,275",
    "M 595,88 Q 590,170 598,248",
    "M 412,202 Q 502,195 594,200",
     ],
    islav: [
    "M 55,320 Q 190,305 322,312",
    "M 60,415 Q 198,402 332,398",
    "M 225,310 Q 232,405 228,495",
     ],
     maurisia: [
    "M 476,250 Q 472,365 478,478",
    "M 326,385 Q 485,380 638,386",
     ],
     fjordan: [
    "M 622,360 Q 795,355 955,358",
    "M 832,245 Q 824,358 815,465",
     ],
     tyros: [
    "M 465,472 Q 462,540 458,602",
    "M 572,446 Q 570,545 574,638",
    "M 692,445 Q 690,505 688,548",
         ],
         };

const LABELS_REGIOES: Record<string, [number, number]> = {
  ferrinte: [490, 155],
  islav: [155, 365],
  maurisia: [485, 375],
  fjordan: [762, 330],
  tyros: [565, 540],
};

const DUCADOS: Record<string, DucadoInfo[]> = {
  maurisia: [
    { nome: "Basília", x: 395, y: 335 },
    { nome: "Calcedônia", x: 550, y: 335 },
    { nome: "Catafracta", x: 395, y: 440 },
    { nome: "Náuplia", x: 550, y: 440 },
  ],
  ferrinte: [
    { nome: "Koraxia", x: 500, y: 155 },
    { nome: "Valéria", x: 330, y: 215 },
    { nome: "Swain", x: 490, y: 245 },
    { nome: "Karossa", x: 700, y: 215 },
  ],
  tyros: [
    { nome: "Caldria", x: 420, y: 540 },
    { nome: "Varyon", x: 510, y: 535 },
    { nome: "Alkasia", x: 635, y: 555 },
    { nome: "Tarhunt", x: 745, y: 575 },
  ],
  islav: [
    { nome: "Moravia", x: 230, y: 330 },
    { nome: "Bórgam", x: 150, y: 430 },
    { nome: "Branislav", x: 315, y: 430 },
    { nome: "Falken", x: 145, y: 280 },
  ],
  fjordan: [
    { nome: "Nordheim", x: 800, y: 285 },
    { nome: "Elfeheim", x: 875, y: 330 },
    { nome: "Sigruna", x: 770, y: 440 },
    { nome: "Ravenshire", x: 855, y: 470 },
  ],
};

const CAPITAIS = REGIOES_REINOS.map((reg) => {
  const [x, y] = LABELS_REGIOES[reg.id];
  return { regiao: reg.nome, x, y: y + 24 };
});

const MONTANHAS = [
  "M 210 170 Q 300 115 390 155 T 570 145 T 760 205",
  "M 250 190 L 275 165 L 300 195 L 330 155 L 355 185 L 380 150",
  "M 390 170 L 420 135 L 445 175 L 470 130 L 500 170 L 530 135",
  "M 555 145 L 585 115 L 610 155 L 640 125 L 665 165",
  "M 390 440 Q 450 475 480 515 Q 510 555 570 600",
  "M 405 455 L 430 430 L 450 465 L 475 445 L 495 480",
  "M 520 535 L 545 510 L 565 550 L 590 525",
];

const FLORESTAS: [number, number][] = [
  [760, 250], [810, 265], [845, 290], [735, 330],
  [820, 390], [860, 420], [740, 465], [790, 485],
  [160, 340], [205, 365], [290, 500], [550, 210],
];

const LAGOS: [number, number, number, number][] = [
  [165, 490, 15, 9],
  [835, 510, 18, 11],
  [560, 350, 12, 8],
];

type Props = {
  onSelectRegiao?: (regiao: RegiaoInfo) => void;
  regiaoSelecionadaId?: string;
};

export const MundoReinos: React.FC<Props> = ({
  onSelectRegiao,
  regiaoSelecionadaId,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [painelRegiao, setPainelRegiao] = useState<RegiaoInfo | null>(null);
  const [painelDucado, setPainelDucado] = useState<{ nome: string; regiao: string } | null>(null);
  const [menuAberto, setMenuAberto]= useState(true);
  const [AbaAtiva, setAbaAtiva] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const mostrarDucados = zoom >= 1.35;
  const mostrarDetalhes = zoom >= 1.8;
  const activeRegionId = regiaoSelecionadaId ?? painelRegiao?.id;
  const selectedRegion = useMemo(
    () => REGIOES_REINOS.find((reg) => reg.id === activeRegionId) ?? null,
    [activeRegionId]
  );

  function changeZoom(amount: number) {
    setZoom((current) => Math.min(2.8, Math.max(0.85, current + amount)));
  }

  function handleWheel(event: React.WheelEvent<SVGSVGElement>) {
    event.preventDefault();
    changeZoom(event.deltaY < 0 ? 0.12 : -0.12);
  }

  function startDrag(event: React.PointerEvent<SVGSVGElement>) {
    if (event.button !== 0) return;
    setDragging(true);
    setDragStart({ x: event.clientX - offset.x, y: event.clientY - offset.y });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: React.PointerEvent<SVGSVGElement>) {
    if (!dragging) return;
    setOffset({ x: event.clientX - dragStart.x, y: event.clientY - dragStart.y });
  }

  function endDrag() {
    setDragging(false);
  }

  function selectRegion(region: RegiaoInfo) {
    setPainelDucado(null);
    setPainelRegiao(region);
    onSelectRegiao?.(region);
  }

  function selectDucado(nome: string, regiao: string) {
    setPainelRegiao(null);
    setPainelDucado({ nome, regiao });
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#182738] text-[#E2D9CE]">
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
           backgroundColor: "rgba(75, 43, 21, 0.95)",
           borderBottom: "1px solid #8E6A3A",
           padding: "8px 16px",
           color: "#F3DFB6",
            }}
            >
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
          <span
          style={{
          backgroundColor: "#2D1A0E",
          border: "1px solid #B08A47",
          borderRadius: "9999px",
          padding: "2px 12px",
          fontSize: "12px",
          fontWeight: "bold",
          whiteSpace: "nowrap",
          }}
          >
         529,25
        </span>
        </header>
      <div className="absolute right-3 top-14 z-20 flex gap-1.5">
        <button
          className="rounded border border-[#74664F] bg-[#1C222E] px-3 py-1 text-lg"
          onClick={() => changeZoom(0.2)}
          aria-label="Aumentar zoom"
        >
          ＋
        </button>
        <button
          className="rounded border border-[#74664F] bg-[#1C222E] px-3 py-1 text-lg"
          onClick={() => changeZoom(-0.2)}
          aria-label="Diminuir zoom"
        >
          －
        </button>
        <button
          className="rounded border border-[#74664F] bg-[#1C222E] px-2 py-1 text-xs"
          onClick={() => {
            setZoom(1);
            setOffset({ x: 0, y: 0 });
          }}
        >
          Redefinir visão
        </button>
      </div>

     <div className="h-full w-full">
        <svg
        ref={svgRef}
        viewBox="0 0 1000 700"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full select-none"
          xmlns="http://www.w3.org/2000/svg"
          onWheel={handleWheel}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          style={{ touchAction: "none", cursor: dragging ? "grabbing" : "grab" }}
        >
          <defs>
            <clipPath id="continente-reinos-clip">
              <path d={CONTORNO_EXTERNO} />
            </clipPath>
            <filter id="sombra-continente">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          <g transform={`translate(${offset.x} ${offset.y}) translate(500 350) scale(${zoom}) translate(-500 -350)`}>
            <path
              d={CONTORNO_EXTERNO}
              fill="#000000"
              opacity="0.38"
              transform="translate(0 7)"
              filter="url(#sombra-continente)"
            />

            <g clipPath="url(#continente-reinos-clip)">
              <rect width="1000" height="700" fill="#B4A47C" />

              {/* Territórios e seleção */}
              <g id="camada-regioes">
                {REGIOES_REINOS.map((reg) => {
                  const selected = selectedRegion?.id === reg.id;
                  const hovered = hoveredId === reg.id;
                  return (
                    <path
                      key={reg.id}
                      id={`regiao-${reg.id}`}
                      d={CAMINHOS_REGIOES[reg.id]}
                      fill={reg.corBase}
                      fillOpacity={selected ? 0.96 : hovered ? 0.9 : 0.82}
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
              {mostrarDetalhes && (
                <>
                  <path
                    d="M 190 80 Q 350 45 520 80 T 760 175 L 700 220 Q 500 170 300 230 Z"
                    fill="#E6E5DC"
                    opacity="0.25"
                  />
                  <path
                    d="M 350 520 Q 470 475 590 535 T 780 590 L 735 650 Q 560 680 400 610 Z"
                    fill="#334C3B"
                    opacity="0.48"
                  />
                  <path
                    d="M 700 300 Q 780 260 865 325 L 870 430 Q 800 455 730 420 Z"
                    fill="#8E9B60"
                    opacity="0.32"
                  />
                  <path
                    d="M 400 350 Q 470 320 535 355 L 540 430 Q 470 455 405 420 Z"
                    fill="#C5B77F"
                    opacity="0.25"
                  />

                  {MONTANHAS.map((path, index) => (
                    <g key={`montanha-${index}`}>
                      <path
                        d={path}
                        fill="none"
                        stroke="#D0C8B6"
                        strokeWidth={index < 4 ? 14 : 9}
                        strokeLinecap="round"
                        opacity="0.82"
                      />
                      <path
                        d={path}
                        fill="none"
                        stroke="#57564F"
                        strokeWidth={index < 4 ? 5 : 4}
                        strokeLinecap="round"
                      />
                    </g>
                  ))}

                  <g fill="none" stroke="#568DA0" strokeLinecap="round" strokeLinejoin="round">
                    <path
                      d="M 110 390 Q 230 330 330 370 T 510 390 Q 590 400 620 475 Q 650 550 750 625"
                      strokeWidth="11"
                    />
                    <path d="M 290 355 Q 320 310 350 290" strokeWidth="4" />
                    <path d="M 510 390 Q 550 345 585 335" strokeWidth="4" />
                    <path d="M 620 475 Q 680 455 715 430" strokeWidth="4" />
                  </g>

                  {LAGOS.map(([x, y, rx, ry], index) => (
                    <ellipse
                      key={`lago-${index}`}
                      cx={x}
                      cy={y}
                      rx={rx}
                      ry={ry}
                      fill="#568DA0"
                      stroke="#D0C8B6"
                      strokeWidth="2"
                    />
                  ))}

                  {FLORESTAS.map(([x, y], index) => (
                    <g key={`floresta-${index}`} transform={`translate(${x} ${y})`}>
                      <path d="M0 -17 L-12 5 L-5 5 L-15 17 L15 17 L5 5 L12 5 Z" fill="#203D2B" />
                      <rect x="-3" y="15" width="6" height="9" fill="#594A35" />
                    </g>
                  ))}
                </>
              )}
              {mostrarDucados && (
                  <g fill="none" stroke="#F2DFB5" strokeWidth="1.4" strokeDasharray="4 4">
                      {REGIOES_REINOS.map((reg) =>
                            FRONTEIRAS_DUCADOS[reg.id]?.map((path, index) => (
                               <path key={`divisa-${reg.id}-${index}`} d={path} />
                                    ))
                                   )}
                                </g>
                                )}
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
                  <path key={index} d={path} />
                ))}
              </g>

              {/* Nomes das regiões */}
              {REGIOES_REINOS.map((reg) => {
                const [x, y] = LABELS_REGIOES[reg.id];
                return (
                  <text
                    key={`label-${reg.id}`}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    fontSize={mostrarDucados ? 22 : 28}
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

              {/* Capitais regionais logo abaixo do nome da região */}
              {mostrarDucados &&
                CAPITAIS.map((capital) => (
                  <g
                    key={capital.regiao}
                    className="cursor-pointer"
                    onClick={() => {
                      const region = REGIOES_REINOS.find((item) => item.nome === capital.regiao);
                      if (region) selectRegion(region);
                    }}
                  >
                      <circle
                      cx={capital.x}
                      cy={capital.y}
                      r="20"
                      fill="#D4AF6A"
                      fillOpacity="0.28"
                      stroke="#D4AF6A"
                      strokeWidth="1"
                    />
                    <circle cx={capital.x} cy={capital.y} r="12" fill="#2D1A0E" stroke="#D4AF6A" strokeWidth="2.5" />
                    <circle cx={capital.x} cy={capital.y} r="4.5" fill="#F3DFB6" />
                    <g transform={`translate(${capital.x} ${capital.y + 21})`}>
                      <rect
                        x="-36"
                        y="-8.5"
                        width="72"
                        height="17"
                        rx="2"
                        fill="#F1E3C6"
                        stroke="#7D5B34"
                        strokeWidth="1.2"
                      />
                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fontSize="9"
                        fontFamily="Georgia, serif"
                        fontWeight="bold"
                        fill="#3E2714"
                      >
                        {capital.regiao.toUpperCase()}
                      </text>
                    </g>
                    </g>
                ))}
              

              {/* Nomes dos ducados no zoom intermediário */}
              {mostrarDucados &&
                REGIOES_REINOS.map((reg) => (
                  <g key={`ducados-${reg.id}`}>
                    {DUCADOS[reg.id].map((ducado) => (
                      <text
                        key={ducado.nome}
                        x={ducado.x}
                        y={ducado.y}
                        textAnchor="middle"
                        fontSize="14"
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
                    ))}
                  </g>
                ))}

              {/* Área reservada para os feudos, a integrar quando houver dados dos jogadores */}
            </g>

            <path d={CONTORNO_EXTERNO} fill="none" stroke="#1E1B18" strokeWidth="5" strokeLinejoin="round" />
          </g>
        </svg>
      </div>

      {/* Painel da região */}
      {painelRegiao && (
        <section className="absolute left-3 top-14 z-30 w-[min(300px,88%)] rounded-lg border border-[#9B875E] bg-[#202A2B] p-4 shadow-xl">
          <button
            type="button"
            onClick={() => setPainelRegiao(null)}
            className="float-right rounded px-2 py-1 hover:bg-white/10"
            aria-label="Fechar painel"
          >
            ×
          </button>
          <h2 className="mb-2 text-xl font-bold text-[#E4C990]">{painelRegiao.nome}</h2>
          <p className="mb-1 text-sm">Posição: {painelRegiao.posicao}</p>
          <p className="mb-3 text-sm">Capital regional independente.</p>
          <h3 className="mb-1 text-sm font-semibold">Ducados</h3>
          <ul className="list-inside list-disc text-sm">
            {DUCADOS[painelRegiao.id].map((ducado) => (
              <li key={ducado.nome}>{ducado.nome}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Painel do ducado */}
      {painelDucado && (
        <section className="absolute bottom-3 left-1/2 z-30 w-[min(360px,92%)] -translate-x-1/2 rounded-lg border border-[#9B875E] bg-[#202A2B] p-4 shadow-xl">
          <button
            type="button"
            onClick={() => setPainelDucado(null)}
            className="absolute right-3 top-2 rounded px-2 py-1 hover:bg-white/10"
            aria-label="Fechar painel"
          >
            ×
          </button>
          <h2 className="mb-1 pr-8 text-lg font-bold text-[#E4C990]">{painelDucado.nome}</h2>
          <p className="text-sm">Região: {painelDucado.regiao}</p>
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
       <button type="button" style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
         Perfil
       </button>
       <button type="button" style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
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
          style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "2px",
          background: "none",
          border: "none",
          color: "inherit",
          fontSize: "10px",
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
    onClick={() => setAbaAtiva((atual) => (atual === "Ação rápida" ? null : "Ação rápida"))}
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
          {AbaAtiva && (
        <section
          style={{
            position: "absolute",
            top: "56px",
            left: "86px",
            right: "12px",
            maxWidth: "340px",
            zIndex: 30,
            backgroundColor: "rgba(45, 26, 14, 0.96)",
            border: "1px solid #B08A47",
            borderRadius: "10px",
            padding: "14px",
            color: "#F3DFB6",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.5)",
          }}
        >
          <button
            type="button"
            onClick={() => setAbaAtiva(null)}
            aria-label="Fechar janela"
            style={{
              float: "right",
              background: "none",
              border: "none",
              color: "#D4AF6A",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            ×
          </button>
          <h2 style={{ margin: "0 0 8px 0", fontSize: "16px", color: "#E4C990" }}>
            {AbaAtiva}
          </h2>
          <p style={{ margin: 0, fontSize: "12px", color: "#D5C3A1" }}>
            Conteúdo de {AbaAtiva} carregado por cima do mapa.
          </p>
        </section>
      )}

    </button>
    </div>
  );
};

export default MundoReinos;
