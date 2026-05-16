# API 文档

## 说明

本项目使用 SpringDoc OpenAPI 3 自动生成 API 文档。

后端启动后访问：`http://localhost:8080/swagger-ui.html`

## 接口规范

### 基础路径

```
/api/v1/
```

### 认证方式

使用 JWT Token 认证，请求头携带：

```
Authorization: Bearer <token>
```

### 统一响应格式

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| code | Integer | 状态码：200 成功，400 参数错误，401 未登录，403 权限不足，500 服务端错误 |
| message | String | 提示信息 |
| data | T | 返回数据 |

### 分页响应格式

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "total": 100,
    "pages": 10,
    "current": 1,
    "records": []
  }
}
```

## 模块列表

| 模块 | 路径 | 说明 |
|------|------|------|
| 用户 | `/api/v1/users` | 用户注册、登录、信息管理 |
| 服务 | `/api/v1/services` | 服务分类、服务列表、服务详情 |
| 订单 | `/api/v1/orders` | 服务预约、订单管理 |
| 地址 | `/api/v1/addresses` | 服务地址管理 |
| 评价 | `/api/v1/reviews` | 服务评价管理 |
