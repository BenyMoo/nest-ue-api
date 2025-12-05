# User Engagement System (UE API)

这是一个基于 NestJS 和 TiDB 构建的用户参与度系统后端项目。

## 功能特性

- **用户认证**: 邮箱注册、登录、JWT 认证（预留）。
- **用户中心**: 个人信息管理、积分查询。
- **积分系统**: 每日签到获取积分、积分流水记录。
- **会员体系**: 积分兑换会员、会员特权管理。

## 技术栈

- **框架**: NestJS
- **数据库**: TiDB (兼容 MySQL)
- **ORM**: TypeORM
- **文档**: Swagger UI

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 数据库配置

本项目使用 TiDB Serverless。

1.  确保你有一个 TiDB 集群。
2.  执行数据库初始化脚本 `database/init.sql` 创建表结构。
3.  检查 `.env` 文件中的数据库连接信息是否正确：

```env
DB_HOST=gateway01.ap-southeast-1.prod.alicloud.tidbcloud.com
DB_PORT=4000
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_DATABASE=ue
DB_SSL_REJECT_UNAUTHORIZED=true
```

### 3. 启动项目

```bash
# 开发模式
npm run start:dev

# 生产模式
npm run start:prod
```

### 4. API 文档

项目启动后，访问 Swagger 文档进行接口测试：

http://localhost:3000/api

## 目录结构

- `src/auth`: 认证模块 (登录, 注册)
- `src/users`: 用户模块 (实体定义)
- `src/points`: 积分模块 (签到, 流水)
- `src/membership`: 会员模块 (兑换, 等级)
- `database/`: SQL 初始化脚本
