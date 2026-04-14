# Asian Family RL

这是一个基于东亚家庭叙述的强化学习（RL）界面项目，将RL_Hive中的概念映射到家庭成员角色。

## 项目概述

- **聪慧的妈妈**：对应Monster，负责基因产出和多代理议会。
- **理性的爸爸**：对应HIVE，负责规则判断和成绩评估。
- **听话的孩子**：对应Shrimp/agent，代表运行中的代理。
- **家庭内部传话层**：消息路由中枢。

项目使用React和Vite构建，提供直观的家庭界面来管理RL过程。

## 界面预览

![东亚家庭](素材/东亚家庭.png)

### 家庭成员

![聪慧的妈妈](素材/聪慧的妈妈.png)
![理性的爸爸](素材/理性的爸爸.png)
![听话的孩子](素材/听话的孩子.png)

## 如何运行

1. 安装依赖：
   ```bash
   npm install
   ```

2. 启动开发服务器：
   ```bash
   npm run dev
   ```

3. 构建生产版本：
   ```bash
   npm run build
   ```

## 文档

- [东亚家庭映射](docs/east-asian-family-mapping.md)
- [UI契约](docs/ui-contracts.md)

## 技术栈

- React 19
- Vite
- 适配器模式用于数据集成