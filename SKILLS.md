# Agent Skills 能力清单

本项目基于 OpenClaw 的 Skill 系统，实现了可插拔的 AI Agent 能力模块。每个 Skill 独立封装特定的工具函数集。

## 已安装 Skill

| Skill | 用途 | 对接平台 |
|-------|------|---------|
| feishu-bitable | 飞书多维表格 CRUD | 飞书 |
| feishu-calendar | 日历日程管理 | 飞书 |
| feishu-task | 任务管理 | 飞书 |
| wecom-schedule | 企业微信日程 | 企业微信 |
| wecom-smartsheet | 智能表格数据管理 | 企业微信 |
| wecom-edit-todo | 待办创建与更新 | 企业微信 |
| wecom-meeting-query | 会议查询与管理 | 企业微信 |
| weather | 天气查询 | 公开 API |
| searxng | 隐私 Web 搜索 | 自建 SearXNG |

## Skill 开发模式

```javascript
// 一个简单的 Skill 示例
module.exports = {
  name: "my-skill",
  description: "自定义技能",
  tools: {
    hello: {
      description: "打招呼",
      handler: async (args) => {
        return `你好, ${args.name}!`;
      }
    }
  }
};
```
