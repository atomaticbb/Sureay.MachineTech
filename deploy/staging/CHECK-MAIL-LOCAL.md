# Sureay 邮件本机验收

未发布到正式站。以下操作不读取生产数据、不需要 Resend 密钥、不会发送邮件。适用于当前 Windows 工作目录：使用已有 Node.js 24 及主项目已安装的依赖，不安装依赖，也不更改主项目。

### 1. 核对外观

在这台 Windows 电脑打开 [邮件预览](http://127.0.0.1:43871/)。三个标签分别对应客户回执、内部图册申请、内部询盘。这里使用固定示例，不会提交表单。若预览已停止，在 PowerShell 运行：

```powershell
Set-Location 'D:\Business\SureayMachineTech\sureay-mail-local'
node .\deploy\staging\preview-mail.mjs
```

### 2. 核对实际提交逻辑

另开一个 PowerShell 窗口：

```powershell
Set-Location 'D:\Business\SureayMachineTech\sureay-mail-local'
node .\deploy\staging\check-mail-local.mjs
```

预期 15 项通过。底层调用本地代码里的 Cloudflare Worker 生产路由，用临时 SQLite 和模拟发信替代正式服务。覆盖客户回执、图册、销售邮件、来源、附件、失败重试和历史邮件。

### 3. 可选：试自己的来源和测试留言

```powershell
node .\deploy\staging\check-mail-local.mjs --sample '/fr/products/single-shaft?utm_source=demo#quote' 'Please quote 40 replacement blades.'
```

预期显示 /api/contact → 201、/api/catalog-download → 200，再列出三封模拟邮件的收件人、回复地址、附件名和邮件文本。内部邮件应保留 /fr/products/single-shaft，但不含 ?utm 或 #quote；测试文件 test-drawing.pdf 只随内部销售询盘发送，客户回执仅内嵌品牌 Logo。脚本固定使用 example.invalid 模拟邮箱。请勿在测试留言中放实际客户数据。

以上验证的是本地代码和模拟请求；不代表真实邮箱送达或 Gmail / Outlook 的实际渲染。正式上线需另行确认。
