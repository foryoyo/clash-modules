# Clash 自用模块

这是 foryoyo 个人维护的 iPhone Clash 配置，只供自用。百度地图或客户端升级后，接口、返回格式和实际效果可能变化。

## 百度地图开屏

[查看模块](./BaiduMaps.sgmodule) · [复制这个链接到 Clash](https://raw.githubusercontent.com/foryoyo/clash-modules/main/BaiduMaps.sgmodule) · [修改历史](https://github.com/foryoyo/clash-modules/commits/main/BaiduMaps.sgmodule)

1. 在 Clash 的「模块」页停用旧的「百度地图精简」「百度地图开屏补充测试」「百度地图遗漏规则测试」。先保留旧模块，便于回退。
2. 在「添加模块 → 链接」粘贴下面的地址并启用。通过链接添加才能从 GitHub 更新。
3. 确认「HTTPS 解密」已开启，证书显示「已就绪」。只信任本机生成的证书。检查模块详情中的「已跳过」，确认正文改写没有被跳过。若出现域名嗅探提醒，核对当前配置的域名嗅探和嗅探 DNS 映射流量两项。
4. 正常打开地图，检查开屏、搜索、路线规划和导航。如果异常，先停用本模块，按需恢复原组合。

```text
https://raw.githubusercontent.com/foryoyo/clash-modules/main/BaiduMaps.sgmodule
```

## 处理范围

| 请求 | 处理方式 |
| --- | --- |
| 广告配置 `/afd/platform`、入口 `/ad-ops/afd/entry` 和素材 `/ad-ops/afd/material_async` | 本机返回 HTTP 200 和空 JSON 对象 |
| 地图营销和两条广告策略接口 | 拒绝匹配的请求 |
| 地图 `/client/phpui2` 且完整参数为 `qt=ads` | 用内置 jq 清空 JSON 中的 `ads.content` 数组，保留其他字段 |

配合自用订阅使用。订阅负责精确拦截 `sofire.baidu.com` 等主机，模块只改写指定接口。其他配置单独导入此模块时不会自动获得订阅里的域名规则。没有远程脚本、定时任务或节点配置。适配 [ProjectClash 模块语法](https://clash.md/zh/guide/modules)，其他客户端的 jq 支持情况需单独核对。

启用模块会影响所有配置。HTTPS 解密覆盖模块末尾列出的四个主机，可能接触同一主机上的位置等敏感信息。请勿上传证书、私钥、订阅地址或日志。

## 自己更新

打开 [BaiduMaps.sgmodule](https://github.com/foryoyo/clash-modules/blob/main/BaiduMaps.sgmodule)，点铅笔修改规则和顶部版本日期，提交到 `main`。保留文件名和路径。等上面的原文链接显示新版本后，在 Clash 模块页点「全部更新」，确认版本日期和启用状态。回退时从历史中复制上一版文件内容，重新提交并更新模块。

接口参考 [yisaings 百度地图精简](https://github.com/yisaings/surge/tree/6bf706262340862f5f932b78d9cb363b14f847a9/baidumap)，按自用场景重新编写。
