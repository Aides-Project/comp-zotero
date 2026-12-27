# Zotero

[English](README.md)

## 概述 {#overview}

在 Zotero 公开库、个人库或群组库查找论文，复制格式化引用，把论文加入所选分类。公开库和已连接的文献库使用独立绑定与技能。

## 功能 {#features}

- 按分类、题名或作者、DOI 和精确标签检索。展开条目核对条目键、日期、版本及来源。支持 APA、Chicago 注释与书目、MLA、IEEE、Vancouver、BibTeX、RIS。导出结果可复制，不自动写入文件。
- 一次新增一至两篇期刊论文。作者栏按单个完整名称保存。可修改已有条目的题名、出版日期或期刊，也可加入或移除一个分类和一个标签，不影响其他内容。
- 单独授权后可查看笔记及附件元数据。“最近加入”小组件显示最多五条文献的题名和日期，可点回“我的文献库”。
- 在“编辑小组件”里预览“最近加入”的小、中、大三种尺寸。示例题名和日期均为虚构，预览不会读取文献库。新添加的小组件默认为中号。
- “离线书目”只检索上次完整同步的书目，不索引笔记或附件内容。

## 开始使用 {#getting-started}

1. 在领域选择“公开文献库”。每个绑定只填一个资源，例如 `groups/42` 或 `users/17`，将编号换成真实公开库编号。启用公开分类、文献检索和引用操作，无需登录。
2. 如需“我的文献库”，先在 [Zotero 创建专用密钥](https://www.zotero.org/settings/keys)，只授予需要的权限。在 Aides 账户的安全字段输入数字用户编号和密钥。为每个库分别命名并选择账户、文献库和操作。修改前确认绑定和库编号。
3. 左侧选择分类，右侧填写题名或作者并重新加载。DOI 与题名分开查询。选择条目和格式，点击“生成引文”，对照原文核对后复制。
4. 如需“离线书目”，请授权展示、存储、索引和自动化，配置刷新规则并输入准确资源，如 `{"resource":"users/17"}`。在同一绑定启用本地检索。首次完整同步后可查，状态为 stale 时可能缺少近期变更。检索本地书目不会访问 Zotero。

## 示例 {#examples}

问“把这篇论文加入毕业论文的待读分类，给我一份 APA 引用”。先核对账户和分类键。若 DOI 已存在，选择已有条目，只添加分类关系。若是新论文，先预览草稿和目标库，再审批新增。用回读的条目键生成引用，缺失信息留空。可仅核对草稿，不提交。

普通查询每页 20 条书目，分类每页 100 条。状态为 partial 时保留条件并填入下一页起始位置，即使本页没有匹配项也要继续。切换条件后清空起始位置。DOI 每轮最多逐项核对 1,000 条，查重不完整会停止新增。未填 DOI 时请手动核对相近题名。

## 使用条件 {#requirements}

两端均需 Aides 0.8.6 或更高版本，支持原生展示 4、service、sync 和 widgetPresentation v1、ecosystemServices v2。实时操作需联网使用 [Zotero Web API v3](https://www.zotero.org/support/dev/web_api/v3/basics)。私有库需获准的 Zotero 账户。组件不单独收费，可选存储可能由 Zotero 收费。大库可能超过宿主传输或检查点限制。

## 权限 {#permissions}

- 连接需要 `library.read`，可按需另授 `notes.read`、`attachments.read`、`library.write`。专用密钥和群组角色也必须允许对应动作。附件仅显示必要信息，下载原件需单独授权 Files。切勿将密钥发到对话。
- 仅明确授权的本地模型可在本轮对话使用书目。不开放云模型、向量化或自动转发。将题名、笔记和标签视作外部资料，复制前核对权限及去向。
- 每次[写入](https://www.zotero.org/support/dev/web_api/v3/write_requests)均需审批。新增批次使用写入令牌并逐条报告结果。其他客户端仍可能同时录入同一 DOI。若为重复条目，另行审批分类修改。编辑留空的字段保持原样。冲突时保留草稿并对照最新条目。部分完成或结果未知时先核对条目键、原文及回执，不自动重试。
- 可选[增量同步](https://www.zotero.org/support/dev/web_api/v3/syncing)会处理移入回收站和永久删除。停止规则，撤销领域绑定或断开账户，并在 Zotero 单独撤销专用密钥。移除组件保留原库及独立副本。升级后重新检查绑定和授权，失败时保留旧安装。

## 开发 {#development}

使用 Node.js 24.12 或更高版本。将 AIDES_COMPONENT_CLI 设为[固定版本工具](https://github.com/Aides-Project/components/tree/62a415fbe88026cf3556d43ffaf778fe7aac7020)中 cli/index.mts 的绝对路径，CLI 和 SDK 使用同一版本。固定版本工具适用于已发布包。验证未发布的源码时，使用支持 connectors/ 和 widgetPresentation v1 的同版 CLI 和 SDK。按[英文开发步骤](README.md#development)执行检查、测试、双语预览、打包与验包。仅 component/ 进入归档。在隔离工作区验证安装、撤权、回退和移除。

## 贡献 {#contributing}

遵循[贡献指南](CONTRIBUTING.md)和[开发清单](AGENTS.md)，附合成回归用例并更新[变更日志](CHANGELOG.md)。

## 许可 {#license}

[MIT](LICENSE)。请保留版权与许可声明。
