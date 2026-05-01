/**
 * AI Agent 能力演示脚本
 * 
 * 展示 OpenClaw Agent 通过 Tool Calling 实现的多平台任务自动化
 * 本 demo 展示了 Agent 调用各类工具完成实际任务的能力
 */

// 模拟 Agent 对话流程 - 钉钉群聊场景
const demoConversations = [
  {
    platform: "钉钉 (DingTalk)",
    user: "领导",
    requests: [
      {
        query: "帮我查一下明天有什么会议",
        tools: ["日历查询", "日程列表"],
        response: "好的领导，查询到明天有以下会议：\n1. 10:00-11:00 产品评审会\n2. 14:00-15:30 项目周会\n3. 16:00-17:00 代码审查"
      },
      {
        query: "在飞书里创建一个产品需求跟踪表",
        tools: ["飞书多维表格创建", "数据表管理", "字段定义"],
        response: "已创建「产品需求跟踪」表格，包含以下字段：\n- 需求名称（文本）\n- 优先级（单选：P0/P1/P2）\n- 状态（单选：待开始/进行中/已完成）\n- 负责人（人员）\n- 截止日期（日期）\n- 描述（文本）"
      },
      {
        query: "帮我在企业微信创建一个待办，提醒我明天下午2点开会",
        tools: ["企业微信待办创建", "日程提醒"],
        response: "已创建待办事项：「项目周会」，提醒时间设置为明天 13:50"
      },
      {
        query: "搜索一下最新的 MiMo V2.5 相关信息",
        tools: ["Web搜索", "SearXNG"],
        response: "搜索结果：小米于4月23日发布 MiMo-V2.5 系列模型，正在全球公测中..."
      }
    ]
  },
  {
    platform: "飞书 (Lark/Feishu)",
    user: "同事",
    requests: [
      {
        query: "我们团队的周报模板在哪？",
        tools: ["飞书文档读取"],
        response: "「团队周报模板」文档在这里：https://xxx.feishu.cn/doc/..."
      },
      {
        query: "帮我把这份设计稿的描述翻译成英文",
        tools: ["AI翻译"],
        response: "已翻译完成，保存到同一文档的英文版中"
      }
    ]
  }
];

// 模拟 Agent Skill 系统
const skillSystem = {
  "weather": {
    name: "天气查询",
    description: "查询指定城市的天气和预报",
    usage: "米家智能联动，根据天气调整家居场景"
  },
  "searxng": {
    name: "隐私搜索",
    description: "通过自建 SearXNG 实例进行隐私友好的 Web 搜索",
    usage: "信息检索、竞品调研、技术文档查询"
  },
  "feishu-bitable": {
    name: "飞书多维表格",
    description: "创建和管理飞书多维表格的完整 CRUD 操作",
    usage: "项目管理表、需求跟踪表、OKR 进度表"
  },
  "wecom-schedule": {
    name: "企业微信日程",
    description: "企业微信日程的查询、创建、修改、闲忙分析",
    usage: "会议协调、团队日程管理"
  }
};

// 输出统计
console.log("🤖 AI Agent 系统概览\n");
console.log(`支持的平台: ${[...new Set(demoConversations.map(c => c.platform))].join(", ")}`);
console.log(`技能数量: ${Object.keys(skillSystem).length}`);
console.log(`模型支持: DeepSeek-V3 (主模型) + DeepSeek-R1 (推理模型)`);
console.log(`\n=== 核心能力 ===`);
console.log("✅ 多平台消息收发（钉钉/飞书/企微/QQ）");
console.log("✅ Tool Calling 执行复杂任务流");
console.log("✅ 飞书多维表格/日历/任务管理");
console.log("✅ 企业微信文档/日程/待办/会议");
console.log("✅ Web 搜索与信息检索");
console.log("✅ 定时任务与心跳检测机制");
console.log("✅ 多轮对话上下文记忆");
console.log("✅ 子代理任务分发\n");

console.log("=== 演示场景 ===");
demoConversations.forEach(conv => {
  console.log(`\n📱 [${conv.platform}] - 用户: ${conv.user}`);
  conv.requests.forEach(r => {
    console.log(`  💬 用户: ${r.query}`);
    console.log(`  🔧 工具: ${r.tools.join(", ")}`);
    console.log(`  🤖 助手: ${r.response}\n`);
  });
});
