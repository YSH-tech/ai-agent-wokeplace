# OpenClaw AI Agent Workspace — 智能助手工作空间

本项目基于 [OpenClaw](https://openclaw.ai) 框架构建了一个全功能的 AI Agent 助手系统，名为"小杨"（Xiao Yang），一个面向日常生产力和智能自动化场景的 AI 打工人。

## 项目概述

本项目构建了一个多平台 AI 助手系统，集成多种 AI 模型和工具，实现日常任务自动化、信息检索、日程管理、待办事项等功能的智能代理。

## 技术栈

- **AI 框架**：OpenClaw（基于 Node.js 的 AI Agent 框架）
- **语言模型**：DeepSeek-V3（主模型）、DeepSeek-R1（推理模型）
- **多平台接入**：钉钉（DingTalk）、飞书（Feishu/Lark）、企业微信（WeCom）、QQ 机器人
- **工具生态**：飞书多维表格、日历、任务管理；企业微信文档、会议、日程、待办
- **技能系统**：自定义 Agent Skills（天气查询、Web 搜索、信息检索等）

## 功能特性

### 多平台通信
- 通过钉钉群聊与用户交互，支持消息卡片、富文本
- 飞书与企业微信的消息收发、文档操作
- QQ 频道消息推送和定时提醒

### AI Agent 能力
- 基于 DeepSeek-V3 的自然语言理解与任务执行
- 支持多轮对话、上下文记忆
- 可扩展的技能系统（Skill）
- 工具调用（Tool Calling）：日程管理、待办操作、会议安排

### 企业集成
- 飞书多维表格的创建、查询、字段管理、数据记录 CRUD
- 飞书日历日程管理、参会人管理、忙闲查询
- 飞书任务管理（待办清单、分组）
- 企业微信文档管理、智能表格、会议创建与管理
- 企业微信日程与待办事项管理

### 自主工作流
- 定时任务（Cron Job）支持
- 心跳检测（Heartbeat）机制，支持周期性主动检查
- 会话内存与长期记忆（MEMORY.md 持久化）
- 子代理（Sub-agent）任务分发

## 项目架构

```
├── openclaw.json          # 主配置文件
├── workspace/             # 工作空间
│   ├── MEMORY.md          # 长期记忆
│   ├── SOUL.md            # 人格定义
│   ├── IDENTITY.md        # 身份信息
│   ├── USER.md            # 用户信息
│   ├── TOOLS.md           # 工具本地配置
│   ├── AGENTS.md          # 代理行为指南
│   ├── HEARTBEAT.md       # 心跳任务配置
│   └── memory/            # 每日记忆
├── skills/                # 自定义技能
└── extensions/            # 平台扩展插件
```

## 使用场景

1. **日常办公助手**：查询日程、创建待办、预约会议
2. **信息检索**：Web 搜索、文档查询
3. **自动化工作流**：定时提醒、周期性检查
4. **多平台协同**：钉钉、飞书、企业微信消息互通
5. **AI 编码辅助**：代码审查、项目维护

## 部署方式

```bash
# 安装 OpenClaw
npm install -g openclaw

# 启动 Gateway
openclaw gateway start

# 查看状态
openclaw status
```

## 许可证

MIT
