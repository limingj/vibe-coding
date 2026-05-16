# 家政小程序

> 基于 uni-app + Spring Boot + MySQL 的家政服务管理平台

## 技术栈

| 模块 | 技术 |
|------|------|
| 小程序 | uni-app (Vue 3 + TypeScript + Pinia) |
| 后端 | Spring Boot 3 + MyBatis-Plus + Java 17 |
| 数据库 | MySQL 8 |
| API 文档 | SpringDoc OpenAPI (Swagger UI) |

## 快速开始

### 环境要求

- Node.js >= 18
- JDK >= 17
- Maven >= 3.8
- MySQL >= 8.0

### 前端 (小程序)

```bash
cd app
npm install
npm run dev:mp-weixin   # 微信小程序开发模式
npm run build:mp-weixin # 微信小程序生产构建
```

### 后端

```bash
cd server
mvn spring-boot:run
```

后端启动后访问 `http://localhost:8080/swagger-ui.html` 查看 API 文档。

### 数据库

```bash
mysql -u root -p < docs/sql/init.sql
```

## 项目结构

```
├── app/              # uni-app 小程序前端
├── server/           # Spring Boot 后端
├── docs/             # 项目文档
│   ├── api/          # API 文档
│   └── sql/          # 数据库脚本
└── CLAUDE.md         # 编码规范
```

## 提交规范

本项目使用 Conventional Commits，提交信息格式：

```
type(scope): description
```

示例：`feat(app): 添加服务预约功能`

详见 [CONTRIBUTING.md](CONTRIBUTING.md)

## License

MIT
