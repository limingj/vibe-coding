# 贡献指南

## 分支管理

| 分支 | 用途 | 说明 |
|------|------|------|
| `master` | 主分支 | 仅发布版本时合并，始终保持可发布状态 |
| `feature/<name>` | 新功能 | 从 master 拉取，完成后合回 |
| `fix/<name>` | Bug 修复 | 从 master 拉取，修复后合回 |
| `hotfix/<name>` | 线上紧急修复 | 从 master 拉取，修复后同时合回 master |

### 分支命名示例

- `feature/user-auth` — 用户认证功能
- `fix/order-calc-bug` — 订单计算 Bug 修复
- `hotfix/login-crash` — 线上登录崩溃修复

## 提交规范

### 提交信息格式 (Conventional Commits)

```
<type>(<scope>): <subject>

<body>

<footer>
```

#### Type

| Type | 说明 |
|------|------|
| `feat` | 新功能 |
| `fix` | Bug 修复 |
| `docs` | 文档更新 |
| `style` | 代码格式调整（不影响功能） |
| `refactor` | 重构（既不是新功能也不是修复） |
| `test` | 测试相关 |
| `chore` | 构建/工具链相关 |
| `perf` | 性能优化 |

#### Scope

- `app` — 小程序前端
- `server` — 后端服务
- `docs` — 文档

#### 示例

```
feat(app): 添加服务分类展示功能

在首页增加服务分类 Tab 切换，支持按保洁、维修、保姆等分类浏览

Closes #12
```

```
fix(server): 修复订单超时取消定时任务

修复了订单超时判断逻辑中时区处理错误的问题
```

## Pull Request 流程

1. Fork 仓库或创建 feature 分支
2. 提交代码前运行 lint 和测试，确保通过
3. 提交 PR，填写 PR 模板
4. 等待 Review，根据反馈修改
5. Review 通过后合并

### PR 要求

- PR 描述需清晰说明**改了什么**和**为什么改**
- 涉及 UI 变动的需附截图
- 涉及 API 变动的需更新 Swagger 文档
- 单个 PR 只做一件事，保持改动范围最小化

## 代码审查要点

- 功能是否按预期工作
- 是否有测试覆盖
- 代码是否清晰易读
- 是否有潜在的性能问题
- 是否遵循项目编码规范

## 版本发布

使用 `CHANGELOG.md` 跟踪每个版本的变更，版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)：

- **MAJOR**：不兼容的 API 变更
- **MINOR**：向后兼容的功能
- **PATCH**：向后兼容的修复
