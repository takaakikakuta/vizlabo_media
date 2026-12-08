import { redirect } from "next/navigation";

/* 事例リバイバルパックは、事例制作代行と1枚のLP（/produce）にまとめた。
   掲載通知などで /revival を案内しても届くよう、LP内のリバイバルパックの節へ送る。 */
export default function RevivalPage() {
  redirect("/produce#revival");
}
