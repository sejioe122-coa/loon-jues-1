/**
 * AntForest Reminder | Loon 3.5.5 (1037)
 * v2.0.0
 * Reminder only: no Alipay RPC, credentials, or energy collection.
 */
(function () {
  "use strict";
  const config = {
    startHour: 7,
    endHour: 9,
    remindEveryMinutes: 30,
    timeZoneOffsetHours: 8
  };
  const storageKey = "antforest.reminder.v2.last-slot";
  try {
    const time = new Date(Date.now() + config.timeZoneOffsetHours * 3600000);
    const hour = time.getUTCHours();
    const minute = time.getUTCMinutes();
    const timeText = time.toISOString().slice(0, 16).replace("T", " ");
    if (hour < config.startHour || hour >= config.endHour) {
      console.log("[蚂蚁森林] 北京时间 " + timeText + "，非提醒时段。");
      return;
    }
    const minuteOfDay = hour * 60 + minute;
    const slot = time.toISOString().slice(0, 10) + ":" +
      Math.floor(minuteOfDay / config.remindEveryMinutes);
    if ($persistentStore.read(storageKey) === slot) {
      console.log("[蚂蚁森林] 本时段已提醒，跳过。");
      return;
    }
    $notification.post(
      "蚂蚁森林领取提醒",
      "北京时间 " + timeText,
      "请打开支付宝，检查自己的能量、好友能量、能量雨、保护罩内可领取能量及任务奖励。本插件仅提醒，不自动领取。"
    );
    if (!$persistentStore.write(slot, storageKey)) {
      console.log("[蚂蚁森林] 保存通知状态失败，可能重复提醒。");
    }
    console.log("[蚂蚁森林] 提醒已发送，不代表能量已收取。");
  } catch (error) {
    console.log("[蚂蚁森林] 运行异常：" + String(error));
  } finally {
    $done();
  }
})();
