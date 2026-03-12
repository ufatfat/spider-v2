# Spider

Spider 是一个基于 Cloudflare Pages + Workers 的全栈 Web 应用。

## 技术栈
- 前端：Vue 3 + TypeScript + Vite
- 后端：Cloudflare Workers + Hono + TypeScript
- 共享包：packages/shared
- 测试：Vitest + Playwright
- 包管理：pnpm
- Monorepo：Turborepo

## AI 工作规则
1. 每次只处理一个 issue 或一个明确任务。
2. 修改代码前先阅读相关文件，保持改动最小。
3. 不做无关重构，不擅自引入新技术栈。
4. 所有新增功能都要补最小必要测试。
5. 提交前必须运行 lint、typecheck、test、build。
6. 遇到需求不明确、缺少密钥、外部依赖不可用时，停止并回报，不要猜。

## 代码约束
- TypeScript 使用 strict 模式。
- 禁止新增 any，优先精确类型。
- Vue 组件使用 `<script setup lang="ts">`。
- API 响应使用 `{ data, meta }` 或 `{ error }` 结构。
- 共享类型优先放在 `packages/shared`。

## 目录约束
- `apps/web`：前端应用
- `apps/api`：Workers API
- `packages/shared`：共享 types / utils

## Git 规范
- 分支命名：`feature/<issue>-<slug>`、`fix/<issue>-<slug>`
- Commit message 使用 Conventional Commits
- PR 必须说明变更内容、测试结果、关联 issue
