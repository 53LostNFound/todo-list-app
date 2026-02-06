# 待办事项应用

一个功能完善的待办事项管理应用，帮助你高效管理日常任务。

## 在线预览

🔗 [点击访问在线演示](https://你的用户名.github.io/todo-list-app/)

## 功能特性

### 待办事项管理
- ✅ **添加待办** - 支持设置标题、描述、分类、优先级、截止日期
- ✅ **编辑待办** - 随时修改待办事项内容
- ✅ **删除待办** - 一键删除不需要的待办
- ✅ **完成状态** - 点击圆圈快速标记完成/未完成

### 筛选与搜索
- 🔍 **搜索功能** - 快速搜索待办事项标题和描述
- 🏷️ **分类筛选** - 按工作、个人、学习、其他分类筛选
- ⚡ **优先级筛选** - 按"dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
## 项目结构

```
todo-list-app/
├── public/                 # 静态资源
├── src/
│   ├── components/         # React 组件
│   │   ├── TodoForm.tsx    # 添加/编辑表单
│   │   ├── TodoItem.tsx    # 单个待办项
│   │   ├── TodoList.tsx    # 待办列表
│   │   ├── FilterBar.tsx   # 筛选栏
│   │   ├── SearchBar.tsx   # 搜索栏
│   │   └── Statistics.tsx  # 统计面板
│   ├── store/
│   │   └── todoStore.ts    # Zustand 状态管理
│   ├── types/
│   │   └── todo.ts         # TypeScript 类型定义
│   ├── utils/
│   │   └── storage.ts      # LocalStorage 封装
│   ├── App.tsx             # 主应用组件
│   └── main.tsx            # 应用入口
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 数据模型

### 待办事项 (Todo)
```typescript
interface Todo {
  id: string;           // 唯一标识
  title: string;        // 标题
  description: string;  // 描述
  category: Category;   // 分类: work | personal | study | other
  priority: Priority;   // 优先级: low | medium | high
  dueDate: string;      // 截止日期 (ISO 格式)
  completed: boolean;   // 是否完成
  createdAt: string;    // 创建时间 (ISO 格式)
}
```

## 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 许可证

[MIT](LICENSE)

## 作者

- GitHub: [@你的用户名](https://github.com/你的用户名)

---

如果这个项目对你有帮助，欢迎给个 ⭐️ Star！
