# 维护自用模块

[返回模块目录](README.md)

## 新增 App

1. 在 GitHub 选择「Add file → Create new file」。用稳定的英文名作为 `AppID`，输入 `modules/<AppID>/<AppID>.sgmodule`。GitHub 会随文件创建目录。同一 App 的资源放在自己的目录里，用到脚本时再建 `scripts/`。
2. 写明自用、作者、日期和功能。只加入已核对的接口，HTTPS 解密主机按需列出。需要远程脚本时使用可直接下载的地址并说明来源。
3. 在同目录创建 `README.md`，记录导入地址、客户端要求、解密范围、依赖、已验证的功能、可能的误拦和回退办法。可以参考[百度地图](modules/BaiduMaps/)。
4. 提交到 `main` 后，在未登录的浏览器里打开模块原文链接，确认返回的是模块文本。验证后在[首页](README.md)表格中新增一行，按实际情况标明测试状态。

将以下路径中的两处 `<AppID>` 替换成同一个名字。

```text
https://raw.githubusercontent.com/foryoyo/clash-modules/main/modules/<AppID>/<AppID>.sgmodule
```

模块头可从下面开始。之后按功能添加对应的规则段。

```ini
#!name=应用名去广告（自用）
#!desc=foryoyo 自用，填写处理范围和版本日期。
#!author=foryoyo
#!homepage=https://github.com/foryoyo/clash-modules
```

首页表格行示例，发布时替换应用名、功能、路径、主机数和验证状态。

```markdown
| 应用名 | [功能](modules/<AppID>/) | [复制模块链接](https://raw.githubusercontent.com/foryoyo/clash-modules/main/modules/<AppID>/<AppID>.sgmodule) | 按实际填写 | 待真机确认 |
```

## 更新与回退

- **更新**　打开对应模块文件，点铅笔编辑规则和版本日期。保持目录名、文件名和分支不变，已导入的设备就能沿用原链接。同步修改该 App 的说明，首页只更新有变化的索引字段。
- **验证**　检查原文链接中的版本，更新 Clash 中的对应模块，核对「已跳过」和日志。测试广告是否消失，也确认 App 的核心功能正常。仅完成离线测试时保留待真机确认标记。
- **回退**　先在手机停用有问题的模块。打开该模块文件的 History，从正常版本恢复对应的规则和资源，提交到原路径，再在 Clash 中更新。保持其他 App 的文件不变。

这是公开仓库。提交前检查差异，排除个人订阅地址、节点、账号、证书、私钥和原始日志。
