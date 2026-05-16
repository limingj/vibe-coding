# CLAUDE.md - 家政小程序项目编码规范

## 项目概览

| 模块 | 技术栈 | 路径 |
|------|--------|------|
| 小程序前端 | uni-app (Vue 3 + TypeScript) | `app/` |
| 后端服务 | Spring Boot 3 + Java 17 | `server/` |
| 数据库 | MySQL 8 | - |

## 目录结构

```
├── app/                    # uni-app 小程序前端
│   ├── src/
│   │   ├── api/            # API 请求封装
│   │   ├── components/     # 公共组件
│   │   ├── pages/          # 页面
│   │   ├── stores/         # Pinia 状态管理
│   │   ├── types/          # TypeScript 类型定义
│   │   └── utils/          # 工具函数
│   ├── package.json
│   └── pages.json
├── server/                 # Spring Boot 后端
│   ├── src/main/java/
│   │   └── com/homemgr/
│   │       ├── controller/ # 控制器
│   │       ├── service/    # 业务逻辑
│   │       ├── mapper/     # 数据访问
│   │       ├── entity/     # 实体类
│   │       ├── dto/        # 数据传输对象
│   │       ├── config/     # 配置类
│   │       └── common/     # 公共类
│   └── pom.xml
├── docs/                   # 项目文档
└── CLAUDE.md              # 本文件
```

## 代码风格

### 通用
- 缩进：4 空格（Java），2 空格（TypeScript/Vue）
- 文件编码：UTF-8
- 行宽：最大 120 字符
- 文件名：kebab-case（如 `user-info.vue`、`UserMapper.java`）

### 前端 (uni-app / Vue 3)
- 使用 `<script setup lang="ts">` 组合式 API
- 组件名：PascalCase（如 `ServiceCard.vue`）
- 变量/函数：camelCase
- 常量：UPPER_SNAKE_CASE
- Props 和 Emits 必须定义类型
- 使用 Pinia 管理全局状态
- 禁止在模板中写复杂逻辑，提取到 computed 或 methods

### 后端 (Spring Boot)
- 类名：PascalCase（如 `UserService`）
- 方法/变量：camelCase
- 常量：UPPER_SNAKE_CASE
- Controller 只负责接收请求和返回响应，业务逻辑在 Service 层
- 使用 Lombok 减少样板代码（`@Data`、`@Builder`、`@Slf4j`）
- 统一使用 `Result<T>` 包装返回格式
- 异常使用全局异常处理器 `@RestControllerAdvice`

## 注释规范

### Java
- 类级别：必须写 Javadoc，说明类的职责
- public 方法：必须写 Javadoc（`@param`、`@return`）
- 复杂业务逻辑：用 `//` 说明为什么（why），不要描述代码做了什么
- Controller 接口：用 Swagger/OpenAPI 注解 `@Operation` 和 `@Parameter`

```java
/**
 * 家政服务管理
 *
 * @author limingj
 */
@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
public class ServiceController {
    private final ServiceService serviceService;

    /**
     * 分页查询服务列表
     *
     * @param pageNum  页码（从 1 开始）
     * @param pageSize 每页数量
     * @return 服务列表分页数据
     */
    @GetMapping
    @Operation(summary = "分页查询服务列表")
    public Result<Page<ServiceVO>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize) {
        return Result.ok(serviceService.listServices(pageNum, pageSize));
    }
}
```

### TypeScript / Vue
- 函数级注释：用 JSDoc 标注参数和返回值
- 复杂逻辑注释：说明"为什么"，不描述"做了什么"
- 不要在每个变量上加注释，变量名应自解释

```typescript
/**
 * 根据城市和服务类型筛选可用服务
 * @param cityId 城市 ID
 * @param serviceType 服务类型枚举
 * @returns 匹配的服务列表
 */
export async function filterServices(
  cityId: number,
  serviceType: ServiceType
): Promise<ServiceItem[]> {
  // 某些城市有政府补贴，需要优先展示
  if (isSubsidyCity(cityId)) {
    return fetchSubsidyServices(cityId, serviceType);
  }
  return fetchNormalServices(cityId, serviceType);
}
```

## API 文档规范

- 后端使用 SpringDoc OpenAPI 3 (Swagger UI)
- 每个 Controller 标注 `@Tag`
- 每个接口标注 `@Operation`，有参数用 `@Parameter`
- 接口路径统一 `/api/` 前缀
- 统一返回格式：

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

错误码规范：
- 200: 成功
- 400: 参数错误
- 401: 未登录
- 403: 权限不足
- 404: 资源不存在
- 500: 服务端错误

## Git 提交规范

### 提交信息格式 (Conventional Commits)

```
<type>(<scope>): <subject>

<body>

<footer>
```

**type 类型**：
- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式调整（不影响功能）
- `refactor`: 重构（既不是新功能也不是修复）
- `test`: 测试相关
- `chore`: 构建/工具链相关
- `perf`: 性能优化

**scope**：`app`（前端）、`server`（后端）、`docs`（文档）

**示例**：
```
feat(app): 添加服务预约功能
fix(server): 修复订单状态更新逻辑
docs: 更新 API 接口文档
refactor(app): 抽取公共请求封装
chore: 升级 Spring Boot 到 3.2
```

### 分支命名
- `main` / `master`: 主分支，仅发布时合并
- `feature/<name>`: 新功能（如 `feature/service-booking`）
- `fix/<name>`: Bug 修复（如 `fix/order-status`）
- `hotfix/<name>`: 线上紧急修复

### PR 提交规范
- PR 标题格式：`type: 简短描述`
- PR 描述需包含：改动内容、测试方式、影响范围
- 合并前必须通过 CI 检查
- 至少 1 人 Review

## 架构原则

1. **前后端分离**：通过 RESTful API 通信，前端不依赖后端实现
2. **单一职责**：每个类/组件只做一件事
3. **DRY**：不要重复自己，提取公共逻辑
4. **先跑通再优化**：先实现功能，再考虑性能
5. **错误处理前置**：前端表单校验 + 后端参数校验双重保障
