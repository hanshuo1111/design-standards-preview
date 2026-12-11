/* src/data/layouts.js */
// Content catalog: PAGES
const PAGES = [
  {
    "group": "web",
    "name": "浅色",
    "file": "web订单-生产订单-订单管理.png",
    "w": 1920,
    "h": 1080,
    "img": "./assets/generated/c8ef05765b6871d8277f.png",
    "regions": [
      {
        "name": "通知栏",
        "kind": "system",
        "box": [
          0,
          0,
          1920,
          56
        ],
        "desc": "页面顶部的统一通知栏，包含品牌标识、工作页面切换、全局工具、通知入口及当前用户。",
        "rule": "整条固定在页面顶部，贯穿屏幕宽度；下方分别承载主导航区和内容区。"
      },
      {
        "name": "主导航区",
        "kind": "nav",
        "box": [
          0,
          56,
          200,
          1024
        ],
        "desc": "首页、订单、程序、设备等业务模块；底部为收起入口。",
        "rule": "导航位置固定；切换后保留明确的选中状态。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          208,
          64,
          1704,
          1008
        ],
        "desc": "当前工作页面的完整内容容器，承载页面标签、查询条件、业务操作和数据内容；树与详情页面还包括对象树。",
        "rule": "整体内容区位于顶部工作区下方、主导航右侧；内部按任务划分子区域。",
        "parent": true,
        "groupId": "content"
      },
      {
        "name": "页面标签区",
        "kind": "nav",
        "box": [
          224,
          64,
          1672,
          55
        ],
        "desc": "订单管理 / 生产信息：当前工作页内的子页面切换。",
        "rule": "导航位置固定；切换后保留明确的选中状态。",
        "childOf": "content"
      },
      {
        "name": "查询筛选区",
        "kind": "filter",
        "box": [
          224,
          119,
          1672,
          56
        ],
        "desc": "订单编号、状态、工件代号、交付日期，以及重置与查询。",
        "rule": "仅改变当前内容的检索或定位条件，不改变全局导航。",
        "childOf": "content"
      },
      {
        "name": "列表工具栏",
        "kind": "action",
        "box": [
          224,
          175,
          1672,
          48
        ],
        "desc": "新建订单、暂停、批量删除、下发、执行；作用于列表或选中行。",
        "rule": "操作与作用对象邻近；明确禁用、执行中、成功及失败状态。",
        "childOf": "content"
      },
      {
        "name": "列表内容与滚动容器",
        "kind": "content",
        "box": [
          224,
          223,
          1672,
          833
        ],
        "desc": "表头、订单数据、行内操作与剩余内容空间。右侧编辑/删除属于行级操作，不是全局操作。",
        "rule": "内容随当前对象和任务变化；溢出时在内容容器内滚动。",
        "childOf": "content"
      }
    ],
    "note": "列表型模板：内容区内依次组织页面标签、查询筛选、列表工具栏和数据列表。深浅主题共享区域结构。"
  },
  {
    "group": "web",
    "name": "深色",
    "file": "web订单-生产订单-订单管理-1.png",
    "w": 1920,
    "h": 1080,
    "img": "./assets/generated/e4303e6cae739d6e7605.png",
    "regions": [
      {
        "name": "通知栏",
        "kind": "system",
        "box": [
          0,
          0,
          1920,
          56
        ],
        "desc": "页面顶部的统一通知栏，包含品牌标识、工作页面切换、全局工具、通知入口及当前用户。",
        "rule": "整条固定在页面顶部，贯穿屏幕宽度；下方分别承载主导航区和内容区。"
      },
      {
        "name": "主导航区",
        "kind": "nav",
        "box": [
          0,
          56,
          200,
          1024
        ],
        "desc": "首页、订单、程序、设备等业务模块；底部为收起入口。",
        "rule": "导航位置固定；切换后保留明确的选中状态。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          208,
          64,
          1704,
          1008
        ],
        "desc": "当前工作页面的完整内容容器，承载页面标签、查询条件、业务操作和数据内容；树与详情页面还包括对象树。",
        "rule": "整体内容区位于顶部工作区下方、主导航右侧；内部按任务划分子区域。",
        "parent": true,
        "groupId": "content"
      },
      {
        "name": "页面标签区",
        "kind": "nav",
        "box": [
          224,
          64,
          1672,
          55
        ],
        "desc": "订单管理 / 生产信息：当前工作页内的子页面切换。",
        "rule": "导航位置固定；切换后保留明确的选中状态。",
        "childOf": "content"
      },
      {
        "name": "查询筛选区",
        "kind": "filter",
        "box": [
          224,
          119,
          1672,
          56
        ],
        "desc": "订单编号、状态、工件代号、交付日期，以及重置与查询。",
        "rule": "仅改变当前内容的检索或定位条件，不改变全局导航。",
        "childOf": "content"
      },
      {
        "name": "列表工具栏",
        "kind": "action",
        "box": [
          224,
          175,
          1672,
          48
        ],
        "desc": "新建订单、暂停、批量删除、下发、执行；作用于列表或选中行。",
        "rule": "操作与作用对象邻近；明确禁用、执行中、成功及失败状态。",
        "childOf": "content"
      },
      {
        "name": "列表内容与滚动容器",
        "kind": "content",
        "box": [
          224,
          223,
          1672,
          833
        ],
        "desc": "表头、订单数据、行内操作与剩余内容空间。右侧编辑/删除属于行级操作，不是全局操作。",
        "rule": "内容随当前对象和任务变化；溢出时在内容容器内滚动。",
        "childOf": "content"
      }
    ],
    "note": "列表型模板：内容区内依次组织页面标签、查询筛选、列表工具栏和数据列表。深浅主题共享区域结构。"
  },
  {
    "group": "touch",
    "name": "测量室 · 工件检测",
    "file": "16-9 机旁触摸屏控制端-测量室-工件检测.png",
    "w": 1920,
    "h": 1080,
    "img": "./assets/generated/1a5f6061b6097e5d84c6.png",
    "regions": [
      {
        "name": "通知栏",
        "kind": "system",
        "box": [
          0,
          0,
          1920,
          64
        ],
        "desc": "顶部通知栏，包含品牌标识、当前用户、时间及全局工具入口。",
        "rule": "固定在页面顶部，持续展示全局信息和通知入口。"
      },
      {
        "name": "导航区",
        "kind": "nav",
        "box": [
          0,
          64,
          1920,
          56
        ],
        "desc": "全局、站点1、站点2及前后切换入口，用于选择当前操作站点。",
        "rule": "位于通知栏下方，保持选中站点与导航入口的位置稳定。"
      },
      {
        "name": "任务标签区",
        "kind": "nav",
        "box": [
          0,
          120,
          1920,
          45
        ],
        "desc": "任务 / 日志，或工件检测 / 日志。",
        "rule": "导航位置固定；切换后保留明确的选中状态。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          0,
          165,
          1920,
          915
        ],
        "desc": "任务标签下方的整体业务内容区域，包含扫码输入、信息核对及任务反馈；找正台页面内分为左右两个工作区。",
        "rule": "保持在任务标签下方；内部按业务任务划分子区域。存在底部操作区时，内容区止于操作区上方。",
        "parent": true
      }
    ],
    "note": "扫码检测型模板：通知栏、导航区、任务标签和内容区；内容区包含扫码输入与检测反馈，当前为空状态。"
  },
  {
    "group": "touch",
    "name": "找正台 · 操作终端",
    "file": "16-9 机旁触摸屏控制端-找正台-操作终端.png",
    "w": 1920,
    "h": 1080,
    "img": "./assets/generated/c74ea3b2ec6ca505465f.png",
    "regions": [
      {
        "name": "通知栏",
        "kind": "system",
        "box": [
          0,
          0,
          1920,
          64
        ],
        "desc": "顶部通知栏，包含品牌标识、当前用户、时间及全局工具入口。",
        "rule": "固定在页面顶部，持续展示全局信息和通知入口。"
      },
      {
        "name": "导航区",
        "kind": "nav",
        "box": [
          0,
          64,
          1920,
          56
        ],
        "desc": "全局、站点1、站点2及前后切换入口，用于选择当前操作站点。",
        "rule": "位于通知栏下方，保持选中站点与导航入口的位置稳定。"
      },
      {
        "name": "任务标签区",
        "kind": "nav",
        "box": [
          0,
          120,
          1920,
          45
        ],
        "desc": "任务 / 日志，或工件检测 / 日志。",
        "rule": "导航位置固定；切换后保留明确的选中状态。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          0,
          165,
          1920,
          793
        ],
        "desc": "任务标签下方的业务内容区，包含工件找正、工件拆卸和任务提示。点击可展开内部区域。",
        "rule": "保持在任务标签下方；内部按业务任务划分子区域。存在底部操作区时，内容区止于操作区上方。",
        "parent": true,
        "groupId": "content"
      },
      {
        "name": "操作区",
        "kind": "action",
        "box": [
          0,
          958,
          1920,
          122
        ],
        "desc": "底部统一操作区，左侧为找正完成，右侧为搬运完成，分别对应内容区内的两个任务。",
        "rule": "固定在内容区下方；两个操作与上方左右任务一一对应。点击可展开具体操作。",
        "parent": true,
        "groupId": "action"
      },
      {
        "name": "工件找正工作区",
        "kind": "content",
        "box": [
          0,
          165,
          960,
          729
        ],
        "desc": "工装、工件扫码与关联状态，等待扫码反馈。字段后的状态标签属于字段反馈。",
        "rule": "内容随当前对象和任务变化；溢出时在内容容器内滚动。",
        "childOf": "content"
      },
      {
        "name": "工件拆卸工作区",
        "kind": "content",
        "box": [
          960,
          165,
          960,
          793
        ],
        "desc": "工装、工件、托盘关联信息；与左侧并列，任务对象独立。",
        "rule": "内容随当前对象和任务变化；溢出时在内容容器内滚动。",
        "childOf": "content"
      },
      {
        "name": "任务提示区",
        "kind": "notice",
        "box": [
          16,
          894,
          928,
          48
        ],
        "desc": "“将工件放置到托盘后，再点击找正完成”，为局部操作指导。",
        "rule": "区分持续状态与即时反馈；消息应明确对象与处理结果。",
        "childOf": "content"
      },
      {
        "name": "找正完成操作区",
        "kind": "action",
        "box": [
          0,
          958,
          960,
          122
        ],
        "desc": "确认左侧工件找正任务完成。",
        "rule": "操作与作用对象邻近；明确禁用、执行中、成功及失败状态。",
        "childOf": "action"
      },
      {
        "name": "搬运完成操作区",
        "kind": "action",
        "box": [
          960,
          958,
          960,
          122
        ],
        "desc": "确认右侧搬运任务完成；与右侧任务一一对应。",
        "rule": "操作与作用对象邻近；明确禁用、执行中、成功及失败状态。",
        "childOf": "action"
      }
    ],
    "note": "双任务型模板：通知栏、导航区、任务标签、内容区与底部操作区；内容区内左右任务分别对应各自的完成操作。"
  },
  {
    "group": "edge",
    "name": "侧边导航",
    "file": "边缘侧03.png",
    "w": 1024,
    "h": 768,
    "img": "./assets/generated/7fb794283b93d021fd1a.png",
    "regions": [
      {
        "name": "系统栏",
        "kind": "system",
        "box": [
          0,
          0,
          198,
          40
        ],
        "desc": "品牌、当前用户、时间及全局工具。这里是身份与系统状态，不等同于通知栏。",
        "rule": "固定在页面顶部；业务内容滚动时保持系统上下文。"
      },
      {
        "name": "设备连接状态区",
        "kind": "notice",
        "box": [
          723,
          4,
          228,
          32
        ],
        "desc": "绿色状态点与当前设备标识，属于持续连接状态。",
        "rule": "区分持续状态与即时反馈；消息应明确对象与处理结果。"
      },
      {
        "name": "返回入口",
        "kind": "action",
        "box": [
          960,
          0,
          64,
          40
        ],
        "desc": "返回上一级。",
        "rule": "操作与作用对象邻近；明确禁用、执行中、成功及失败状态。"
      },
      {
        "name": "主导航与系统工具区",
        "kind": "nav",
        "box": [
          0,
          40,
          56,
          728
        ],
        "desc": "首页、监控、刀表、履历、统计、调整；底部为用户、设置与信息。",
        "rule": "导航位置固定；切换后保留明确的选中状态。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          64,
          48,
          952,
          656
        ],
        "desc": "导航右侧、顶部系统栏与底部状态栏之间的完整业务内容区。包含当前页面的标题、查询工具、数据列表、分页及相关业务操作。点击可展开内部细分区域。",
        "rule": "默认显示整体内容区；点击展开子分区，再次点击收起。左侧画面与右侧目录同步。",
        "parent": true,
        "groupId": "content"
      },
      {
        "name": "操作结果反馈区",
        "kind": "notice",
        "box": [
          64,
          720,
          200,
          40
        ],
        "desc": "操作成功反馈，位于底部左侧，不承担持续告警展示。",
        "rule": "区分持续状态与即时反馈；消息应明确对象与处理结果。"
      },
      {
        "name": "监控与时间状态区",
        "kind": "notice",
        "box": [
          796,
          712,
          228,
          56
        ],
        "desc": "监控开启状态及系统时间。",
        "rule": "区分持续状态与即时反馈；消息应明确对象与处理结果。"
      },
      {
        "name": "页面标题区",
        "kind": "content",
        "box": [
          80,
          64,
          440,
          33
        ],
        "desc": "监控列表，说明当前页面。",
        "rule": "内容随当前对象和任务变化；溢出时在内容容器内滚动。",
        "childOf": "content"
      },
      {
        "name": "显示与对象选择区",
        "kind": "action",
        "box": [
          770,
          64,
          230,
          33
        ],
        "desc": "显示/隐藏及当前刀库对象 Q1。",
        "rule": "操作与作用对象邻近；明确禁用、执行中、成功及失败状态。",
        "childOf": "content"
      },
      {
        "name": "双栏监控内容区",
        "kind": "content",
        "box": [
          80,
          112,
          920,
          520
        ],
        "desc": "刀序号、刀号、属性、寿命进度及报警开关；报警开关是行内操作。",
        "rule": "内容随当前对象和任务变化；溢出时在内容容器内滚动。",
        "childOf": "content"
      },
      {
        "name": "分页区",
        "kind": "nav",
        "box": [
          410,
          650,
          276,
          50
        ],
        "desc": "切换监控记录页。",
        "rule": "导航位置固定；切换后保留明确的选中状态。",
        "childOf": "content"
      }
    ],
    "note": "监控型模板：双栏数据、行内开关、分页与底部反馈。顶部设备连接状态不应与操作成功提示混为一类。"
  },
  {
    "group": "pda",
    "name": "采购入库",
    "file": "pad采购入库.png",
    "w": 390,
    "h": 845,
    "img": "./assets/generated/b944880c6e3e8c93ffdc.png",
    "regions": [
      {
        "name": "操作系统状态栏",
        "kind": "system",
        "box": [
          0,
          0,
          390,
          44
        ],
        "desc": "系统时间、信号与电量；由终端系统管理。",
        "rule": "作为安全区域保留；不放置业务通知。"
      },
      {
        "name": "页面导航区",
        "kind": "nav",
        "box": [
          0,
          44,
          390,
          50
        ],
        "desc": "返回、当前任务标题；采购入库稿还包含相机入口。",
        "rule": "导航位置固定；切换后保留明确的选中状态。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          0,
          94,
          390,
          659
        ],
        "desc": "页面导航下方的完整业务内容区，包含扫码识别、信息核对、资源选择或任务列表。",
        "rule": "整体展示为一个内容区，上接页面导航，下接底部业务操作或系统安全区。",
        "parent": true
      },
      {
        "name": "操作区",
        "kind": "action",
        "box": [
          0,
          753,
          390,
          64
        ],
        "desc": "采购入库主操作；当前原稿展示禁用状态。",
        "rule": "操作与作用对象邻近；明确禁用、执行中、成功及失败状态。"
      },
      {
        "name": "底部系统安全区",
        "kind": "safe",
        "box": [
          0,
          817,
          390,
          28
        ],
        "desc": "系统手势条所在区域，不属于业务操作区。",
        "rule": "底部业务按钮避开手势区域；适配不同终端安全边距。"
      }
    ],
    "note": "扫码表单型模板：扫码识别 → 字段核对 → 底部提交。图片文件名使用 pad，按你描述的手持扫码端归类。"
  },
  {
    "group": "pda",
    "name": "空托出库",
    "file": "pad空托出库.png",
    "w": 390,
    "h": 845,
    "img": "./assets/generated/e9bea9205af800aebe8a.png",
    "regions": [
      {
        "name": "操作系统状态栏",
        "kind": "system",
        "box": [
          0,
          0,
          390,
          44
        ],
        "desc": "系统时间、信号与电量；由终端系统管理。",
        "rule": "作为安全区域保留；不放置业务通知。"
      },
      {
        "name": "页面导航区",
        "kind": "nav",
        "box": [
          0,
          44,
          390,
          50
        ],
        "desc": "返回、当前任务标题；采购入库稿还包含相机入口。",
        "rule": "导航位置固定；切换后保留明确的选中状态。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          0,
          94,
          390,
          629
        ],
        "desc": "页面导航下方的完整业务内容区，包含扫码识别、信息核对、资源选择或任务列表。",
        "rule": "整体展示为一个内容区，上接页面导航，下接底部业务操作或系统安全区。",
        "parent": true
      },
      {
        "name": "操作区",
        "kind": "action",
        "box": [
          0,
          723,
          390,
          94
        ],
        "desc": "空托出库按钮，以及自动分配空托并调度的操作说明。",
        "rule": "操作与作用对象邻近；明确禁用、执行中、成功及失败状态。"
      },
      {
        "name": "底部系统安全区",
        "kind": "safe",
        "box": [
          0,
          817,
          390,
          28
        ],
        "desc": "系统手势条所在区域，不属于业务操作区。",
        "rule": "底部业务按钮避开手势区域；适配不同终端安全边距。"
      }
    ],
    "note": "资源选择型模板：识别接驳口 → 查看占用状态并选择 → 底部发起任务。"
  },
  {
    "group": "pda",
    "name": "退货出库",
    "file": "pad退货出库.png",
    "w": 390,
    "h": 845,
    "img": "./assets/generated/a46d51fe91704493f51c.png",
    "regions": [
      {
        "name": "操作系统状态栏",
        "kind": "system",
        "box": [
          0,
          0,
          390,
          44
        ],
        "desc": "系统时间、信号与电量；由终端系统管理。",
        "rule": "作为安全区域保留；不放置业务通知。"
      },
      {
        "name": "页面导航区",
        "kind": "nav",
        "box": [
          0,
          44,
          390,
          50
        ],
        "desc": "返回、当前任务标题；采购入库稿还包含相机入口。",
        "rule": "导航位置固定；切换后保留明确的选中状态。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          0,
          94,
          390,
          723
        ],
        "desc": "页面导航下方的完整业务内容区，包含扫码识别、信息核对、资源选择或任务列表。",
        "rule": "整体展示为一个内容区，上接页面导航，下接底部业务操作或系统安全区。",
        "parent": true
      },
      {
        "name": "底部系统安全区",
        "kind": "safe",
        "box": [
          0,
          817,
          390,
          28
        ],
        "desc": "系统手势条所在区域，不属于业务操作区。",
        "rule": "底部业务按钮避开手势区域；适配不同终端安全边距。"
      }
    ],
    "note": "任务列表型模板：状态与进度嵌入卡片。原稿未展示卡片点击后的详情，不预设后续交互。"
  },
{
  "group": "visual",
  "name": "能源管理驾驶舱",
  "file": "北京发那科能源管理驾驶舱.png",
  "w": 1920,
  "h": 1080,
  "img": "./assets/energy-dashboard.png",
  "regions": [
    {
      "name": "系统信息栏",
      "kind": "system",
      "box": [
        0,
        0,
        1920,
        42
      ],
      "desc": "展示驾驶舱名称、园区、EMS在线状态、时间与统计周期。",
      "rule": "固定在页面顶部，保持业务归属与系统状态可见。"
    },
    {
      "name": "内容区",
      "kind": "content",
      "box": [
        6,
        48,
        1908,
        1026
      ],
      "desc": "能源指标、厂区实景、能耗分析与环境能效信息。点击展开各功能分区。",
      "rule": "以厂区实景为视觉中心，两侧承载分析信息，顶部放置关键指标。",
      "parent": true,
      "groupId": "content"
    },
    {
      "name": "核心指标区",
      "kind": "content",
      "box": [
        6,
        48,
        1908,
        105
      ],
      "desc": "总碳排、综合能耗、总用电、燃气、用水、光伏及能源利用率。",
      "rule": "关键指标使用统一卡片结构，数值、单位、口径明确区分。",
      "childOf": "content"
    },
    {
      "name": "能耗趋势区",
      "kind": "content",
      "box": [
        6,
        159,
        472,
        224
      ],
      "desc": "跨年度用电、用水、用气与光伏发电趋势。",
      "rule": "图例、单位与年份清晰可辨，同类数据保持一致配色。",
      "childOf": "content"
    },
    {
      "name": "能源结构占比区",
      "kind": "content",
      "box": [
        6,
        389,
        472,
        225
      ],
      "desc": "能源消费构成与市电、绿电、光伏占比。",
      "rule": "占比与总量并列展示，图例与数据一一对应。",
      "childOf": "content"
    },
    {
      "name": "市电分时用电区",
      "kind": "content",
      "box": [
        6,
        620,
        472,
        224
      ],
      "desc": "按星期展示尖峰平谷分时用电。",
      "rule": "使用堆叠柱状图比较总量和分时构成。",
      "childOf": "content"
    },
    {
      "name": "单位面积能耗区",
      "kind": "content",
      "box": [
        6,
        850,
        472,
        224
      ],
      "desc": "单位面积能耗、碳排、水耗、燃气及建筑面积。",
      "rule": "同时展示指标、单位与统计周期，避免混淆总量和强度。",
      "childOf": "content"
    },
    {
      "name": "厂区实景与楼宇信息区",
      "kind": "content",
      "box": [
        484,
        159,
        952,
        685
      ],
      "desc": "厂区实景与重点楼宇的综合能耗、碳排标记。",
      "rule": "实景承载空间定位；浮层靠近对应楼宇，保持图像可读性。",
      "childOf": "content"
    },
    {
      "name": "碳排放分析区",
      "kind": "content",
      "box": [
        484,
        850,
        952,
        224
      ],
      "desc": "碳排放来源、直接排放和外购电力趋势及减排策略。",
      "rule": "分解、趋势与预测分组展示，明确单位与年份。",
      "childOf": "content"
    },
    {
      "name": "当前天气区",
      "kind": "content",
      "box": [
        1442,
        159,
        472,
        224
      ],
      "desc": "气温、天气、湿度、风力、气压、能见度和降水。",
      "rule": "作为能源分析的环境上下文，说明更新时间与来源。",
      "childOf": "content"
    },
    {
      "name": "大气质量区",
      "kind": "content",
      "box": [
        1442,
        389,
        472,
        225
      ],
      "desc": "AQI、空气质量及污染物监测值。",
      "rule": "等级、数值、单位和解释并列，避免仅靠颜色表达。",
      "childOf": "content"
    },
    {
      "name": "绿色工厂区",
      "kind": "content",
      "box": [
        1442,
        620,
        472,
        224
      ],
      "desc": "绿电比例、光伏装机、水利用率、固废利用率与余热回收。",
      "rule": "按一致网格展示可持续发展指标及认证状态。",
      "childOf": "content"
    },
    {
      "name": "机房能效区",
      "kind": "content",
      "box": [
        1442,
        850,
        472,
        224
      ],
      "desc": "PUE与目标值、IT负载、制冷功率、UPS效率和机房数量。",
      "rule": "突出当前PUE及目标，辅助指标保持次级层次。",
      "childOf": "content"
    }
  ],
  "note": "能碳驾驶舱模板：顶部系统信息与核心指标，中部厂区实景，两侧分析与环境信息。点击内容区展开详细分区。"
},
  {
    "group": "visual",
    "name": "基础版标准大屏",
    "file": "基础版标准大屏.png",
    "w": 1920,
    "h": 1080,
    "img": "./assets/generated/5f5998f34439cd10efdc.png",
    "regions": [
      {
        "name": "通知栏",
        "kind": "system",
        "box": [
          24,
          24,
          1872,
          72
        ],
        "desc": "顶部生产线名称、当前时间与日期，建立大屏的业务归属和时间上下文。",
        "rule": "位于屏幕顶部，持续展示当前产线与时间。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          24,
          112,
          1872,
          944
        ],
        "desc": "整屏监控内容，包含设备状态、产线模型、报警、产能和历史趋势。点击展开内部功能分区。",
        "rule": "默认展示整体内容区；点击后，左侧标注与右侧目录同步展开。",
        "parent": true,
        "groupId": "content"
      },
      {
        "name": "设备监控标题区",
        "kind": "content",
        "box": [
          24,
          112,
          1872,
          48
        ],
        "desc": "设备监控模块的标题与分区标识。",
        "rule": "随当前产线与时间范围更新；状态和指标以原稿业务定义为准。",
        "childOf": "content"
      },
      {
        "name": "设备实时状态区",
        "kind": "content",
        "box": [
          40,
          176,
          432,
          188
        ],
        "desc": "设备总数及运行、待机、报警、停机数量。",
        "rule": "随当前产线与时间范围更新；状态和指标以原稿业务定义为准。",
        "childOf": "content"
      },
      {
        "name": "当日利用率区",
        "kind": "content",
        "box": [
          40,
          391,
          432,
          83
        ],
        "desc": "当日总利用率指标与进度。",
        "rule": "随当前产线与时间范围更新；状态和指标以原稿业务定义为准。",
        "childOf": "content"
      },
      {
        "name": "当前报警信息区",
        "kind": "content",
        "box": [
          40,
          500,
          432,
          196
        ],
        "desc": "当前报警设备、报警号、内容和开始时间。",
        "rule": "随当前产线与时间范围更新；状态和指标以原稿业务定义为准。",
        "childOf": "content"
      },
      {
        "name": "产线模型区",
        "kind": "content",
        "box": [
          496,
          168,
          920,
          538
        ],
        "desc": "中央产线三维模型及各设备状态指示。",
        "rule": "随当前产线与时间范围更新；状态和指标以原稿业务定义为准。",
        "childOf": "content"
      },
      {
        "name": "当日产能区",
        "kind": "content",
        "box": [
          1448,
          176,
          432,
          122
        ],
        "desc": "当天累计产能核心指标。",
        "rule": "随当前产线与时间范围更新；状态和指标以原稿业务定义为准。",
        "childOf": "content"
      },
      {
        "name": "月产能统计区",
        "kind": "content",
        "box": [
          1448,
          324,
          432,
          356
        ],
        "desc": "各日期产能及完成率对比。",
        "rule": "随当前产线与时间范围更新；状态和指标以原稿业务定义为准。",
        "childOf": "content"
      },
      {
        "name": "月利用率统计区",
        "kind": "content",
        "box": [
          24,
          726,
          928,
          330
        ],
        "desc": "设备或产线月利用率趋势。",
        "rule": "随当前产线与时间范围更新；状态和指标以原稿业务定义为准。",
        "childOf": "content"
      },
      {
        "name": "设备状态演变区",
        "kind": "content",
        "box": [
          968,
          726,
          928,
          330
        ],
        "desc": "当日各设备运行、待机、报警与停机的时间分布。",
        "rule": "随当前产线与时间范围更新；状态和指标以原稿业务定义为准。",
        "childOf": "content"
      }
    ],
    "note": ""
  },
  {
    "group": "web",
    "name": "顶部导航 · 数据分析",
    "file": "web端顶部导航(2).png",
    "w": 1920,
    "h": 1080,
    "img": "./assets/generated/a15e887a719496d5fa6b.png",
    "regions": [
      {
        "name": "通知栏",
        "kind": "system",
        "box": [
          0,
          0,
          1920,
          56
        ],
        "desc": "品牌、全局工具与管理员入口。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。"
      },
      {
        "name": "顶部导航区",
        "kind": "nav",
        "box": [
          0,
          56,
          1920,
          56
        ],
        "desc": "对象路径、数据分析等模块入口与返回。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          8,
          120,
          1904,
          952
        ],
        "desc": "样本与刀具、数据图表及NC程序构成的三栏内容。点击展开。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "parent": true,
        "groupId": "content"
      },
      {
        "name": "对象与样本区",
        "kind": "content",
        "box": [
          8,
          120,
          424,
          200
        ],
        "desc": "加工对象、样本选择与时间范围。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "childOf": "content"
      },
      {
        "name": "刀具清单区",
        "kind": "content",
        "box": [
          8,
          328,
          424,
          744
        ],
        "desc": "刀具明细与刀序总数。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "childOf": "content"
      },
      {
        "name": "分析标签与参数区",
        "kind": "filter",
        "box": [
          440,
          120,
          1148,
          120
        ],
        "desc": "总览、分析标签与刀具参数。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "childOf": "content"
      },
      {
        "name": "主轴负载区",
        "kind": "content",
        "box": [
          440,
          248,
          1148,
          456
        ],
        "desc": "主轴负载趋势与区间选择。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "childOf": "content"
      },
      {
        "name": "加工轨迹区",
        "kind": "content",
        "box": [
          440,
          712,
          1148,
          360
        ],
        "desc": "三维轨迹、实时数据及筛选。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "childOf": "content"
      },
      {
        "name": "NC程序区",
        "kind": "content",
        "box": [
          1596,
          120,
          316,
          952
        ],
        "desc": "程序控制、文本检索及程序内容。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "childOf": "content"
      }
    ],
    "note": ""
  },
  {
    "group": "edge",
    "name": "顶部导航",
    "file": "边缘端顶部导航.jpg",
    "w": 1024,
    "h": 768,
    "img": "./assets/generated/5920e257418d9c5b1fd1.jpg",
    "regions": [
      {
        "name": "通知栏",
        "kind": "system",
        "box": [
          0,
          0,
          1024,
          40
        ],
        "desc": "应用名称、机床连接、状态时长及全局工具。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。"
      },
      {
        "name": "顶部导航区",
        "kind": "nav",
        "box": [
          0,
          40,
          1024,
          40
        ],
        "desc": "串联程序、在机测量补偿、刀具保护与配置。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          8,
          88,
          1008,
          632
        ],
        "desc": "机床配置和工作坐标系卡片。点击展开。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "parent": true,
        "groupId": "content"
      },
      {
        "name": "操作区",
        "kind": "action",
        "box": [
          657,
          728,
          359,
          32
        ],
        "desc": "清空数据、输出串联程序、传输至CNC。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。"
      },
      {
        "name": "机床配置区",
        "kind": "content",
        "box": [
          8,
          88,
          670,
          168
        ],
        "desc": "机床厂商、型号、IP及端口。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "childOf": "content"
      },
      {
        "name": "坐标示意区",
        "kind": "content",
        "box": [
          686,
          88,
          330,
          168
        ],
        "desc": "工件坐标方向与定位示意。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "childOf": "content"
      },
      {
        "name": "坐标系工具栏",
        "kind": "action",
        "box": [
          8,
          264,
          1008,
          32
        ],
        "desc": "工作坐标系标题与添加坐标系操作。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "childOf": "content"
      },
      {
        "name": "工作坐标系卡片区",
        "kind": "content",
        "box": [
          8,
          304,
          1008,
          416
        ],
        "desc": "G54至G59的程序路径、靠装点坐标和旋转参数。",
        "rule": "与当前对象及任务关联；页面分区与右侧目录同步。",
        "childOf": "content"
      }
    ],
    "note": ""
  },
  {
    "group": "web",
    "name": "混合导航",
    "file": "web-hybrid-navigation.svg",
    "w": 1920,
    "h": 1080,
    "img": "./assets/generated/4aa40d71b53b1bec149c.svg",
    "regions": [
      {
        "name": "通知栏",
        "kind": "system",
        "box": [
          0,
          0,
          1920,
          64
        ],
        "desc": "品牌名称、平台身份、全局通知及用户入口。",
        "rule": "顶部导航选择业务域，侧边导航选择域内页面；内容区随当前页面更新。"
      },
      {
        "name": "顶部导航区",
        "kind": "nav",
        "box": [
          0,
          64,
          1920,
          64
        ],
        "desc": "总览、生产运营、设备管理等一级业务模块。",
        "rule": "顶部导航选择业务域，侧边导航选择域内页面；内容区随当前页面更新。"
      },
      {
        "name": "侧边导航区",
        "kind": "nav",
        "box": [
          0,
          128,
          224,
          952
        ],
        "desc": "生产运营内的二级页面：生产总览、订单管理、计划排程等。",
        "rule": "顶部导航选择业务域，侧边导航选择域内页面；内容区随当前页面更新。"
      },
      {
        "name": "内容区",
        "kind": "content",
        "box": [
          248,
          144,
          1648,
          912
        ],
        "desc": "当前业务页面的内容容器；点击展开页面标题、指标、图表与列表。",
        "rule": "顶部导航选择业务域，侧边导航选择域内页面；内容区随当前页面更新。",
        "parent": true,
        "groupId": "content"
      },
      {
        "name": "页面标题与操作区",
        "kind": "action",
        "box": [
          256,
          144,
          1632,
          112
        ],
        "desc": "页面标题、导出与新建订单操作。",
        "rule": "顶部导航选择业务域，侧边导航选择域内页面；内容区随当前页面更新。",
        "childOf": "content"
      },
      {
        "name": "核心指标区",
        "kind": "content",
        "box": [
          256,
          272,
          1632,
          134
        ],
        "desc": "计划与完成产量、运行率和待处理订单。",
        "rule": "顶部导航选择业务域，侧边导航选择域内页面；内容区随当前页面更新。",
        "childOf": "content"
      },
      {
        "name": "产量趋势区",
        "kind": "content",
        "box": [
          256,
          426,
          1080,
          296
        ],
        "desc": "班次内计划产量与实际产量的趋势对比。",
        "rule": "顶部导航选择业务域，侧边导航选择域内页面；内容区随当前页面更新。",
        "childOf": "content"
      },
      {
        "name": "产线状态区",
        "kind": "content",
        "box": [
          1352,
          426,
          536,
          296
        ],
        "desc": "各产线运行状态及进度。",
        "rule": "顶部导航选择业务域，侧边导航选择域内页面；内容区随当前页面更新。",
        "childOf": "content"
      },
      {
        "name": "生产订单区",
        "kind": "content",
        "box": [
          256,
          742,
          1632,
          306
        ],
        "desc": "生产订单明细、进度与详情入口。",
        "rule": "顶部导航选择业务域，侧边导航选择域内页面；内容区随当前页面更新。",
        "childOf": "content"
      }
    ],
    "note": ""
  }
];

;
/* src/data/icons.js */
// Content catalog: ICON_LIBRARY
const ICON_LIBRARY = [
  {
    "name": "icon-explore",
    "file": "9cfba.svg",
    "category": "导航与方向",
    "src": "./assets/generated/132c58955bdac029e83b.svg"
  },
  {
    "name": "icon-overview",
    "file": "0efca.svg",
    "category": "导航与方向",
    "src": "./assets/generated/3500b3b37125a0a49109.svg"
  },
  {
    "name": "icon-kucun",
    "file": "ccae8.svg",
    "category": "生产与业务",
    "src": "./assets/generated/33fe83b13df74b85f0fa.svg"
  },
  {
    "name": "icon-sync",
    "file": "02b71.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/66a74f887cbe1c0cb8a5.svg"
  },
  {
    "name": "icon-scan",
    "file": "f8304.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/c9a601d71e5c9e7cd178.svg"
  },
  {
    "name": "icon-user",
    "file": "a25d0.svg",
    "category": "用户与系统",
    "src": "./assets/generated/98c01f3d314fb08b1230.svg"
  },
  {
    "name": "icon-copy",
    "file": "b9865.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/a111837f5e0996281bc5.svg"
  },
  {
    "name": "icon-close",
    "file": "2a0b5.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/d3c35360ce8288b6043d.svg"
  },
  {
    "name": "icon-check",
    "file": "ccca1.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/9513ac71131bfb6566fe.svg"
  },
  {
    "name": "icon-add-one",
    "file": "10dba.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/15dafcbffd54fb70272b.svg"
  },
  {
    "name": "icon-work-center",
    "file": "bcfa6.svg",
    "category": "设备与现场",
    "src": "./assets/generated/18e60d4465262bd67c64.svg"
  },
  {
    "name": "icon-equipment",
    "file": "e3c76.svg",
    "category": "设备与现场",
    "src": "./assets/generated/cd493cd9d5133a0395d2.svg"
  },
  {
    "name": "icon-productionLine",
    "file": "b453b.svg",
    "category": "生产与业务",
    "src": "./assets/generated/8efbb173a993c94600f4.svg"
  },
  {
    "name": "icon-wulianpeizhi",
    "file": "4a240.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/9b0afcefa32b87e093ba.svg"
  },
  {
    "name": "icon-equ",
    "file": "5bbc6.svg",
    "category": "设备与现场",
    "src": "./assets/generated/e0199f3adcd99de97f30.svg"
  },
  {
    "name": "icon-shengchanguanli",
    "file": "a9390.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/cb474f63a3e1d5667f18.svg"
  },
  {
    "name": "icon-jiankong",
    "file": "af026.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/3ceeab97f9e5fe504a43.svg"
  },
  {
    "name": "icon-download",
    "file": "ca84a.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/93b87e3146404501cc5e.svg"
  },
  {
    "name": "icon-remind",
    "file": "9baef.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/14a5cb9def5efd84fee1.svg"
  },
  {
    "name": "icon_drag",
    "file": "d1177.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/bea4ca8437dd1fb8adc4.svg"
  },
  {
    "name": "icon-tool",
    "file": "f1474.svg",
    "category": "设备与现场",
    "src": "./assets/generated/90fa0207428980fc2a88.svg"
  },
  {
    "name": "icon-branches",
    "file": "2e817.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/14ea49fc8c8703ca2579.svg"
  },
  {
    "name": "icon-lock",
    "file": "b370a.svg",
    "category": "用户与系统",
    "src": "./assets/generated/5e6064074d9fd6a87d7a.svg"
  },
  {
    "name": "icon-delete-one",
    "file": "bcef7.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/b74b0a0f0dea6b15f238.svg"
  },
  {
    "name": "icon-stock",
    "file": "c3d02.svg",
    "category": "生产与业务",
    "src": "./assets/generated/35e8ae02478c531c74d0.svg"
  },
  {
    "name": "icon-craft",
    "file": "9ba9b.svg",
    "category": "生产与业务",
    "src": "./assets/generated/d9179ca377bb70ec97af.svg"
  },
  {
    "name": "icon-iot-service",
    "file": "e66e2.svg",
    "category": "用户与系统",
    "src": "./assets/generated/212460c85b91891339eb.svg"
  },
  {
    "name": "icon-enterprise",
    "file": "5f65c.svg",
    "category": "用户与系统",
    "src": "./assets/generated/d28e646f921cf299e6c7.svg"
  },
  {
    "name": "icon-area",
    "file": "4568c.svg",
    "category": "用户与系统",
    "src": "./assets/generated/482cbe78c75a5bd4a133.svg"
  },
  {
    "name": "icon-material",
    "file": "2d191.svg",
    "category": "生产与业务",
    "src": "./assets/generated/7f62d6843213bd729846.svg"
  },
  {
    "name": "icon-clamp",
    "file": "7530b.svg",
    "category": "设备与现场",
    "src": "./assets/generated/ea2c961e6f64733012e6.svg"
  },
  {
    "name": "icon-forbid",
    "file": "b3d00.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/a101689149ed4ca916ab.svg"
  },
  {
    "name": "icon-attention",
    "file": "59b3c.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/b5407675331078a921b9.svg"
  },
  {
    "name": "icon-transform",
    "file": "b0f2a.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/cbce3fa31b917d22527f.svg"
  },
  {
    "name": "icon-history",
    "file": "033a0.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/a0e5384c17367e50394e.svg"
  },
  {
    "name": "icon-local",
    "file": "920f8.svg",
    "category": "导航与方向",
    "src": "./assets/generated/c803390f0da6aaf7aa36.svg"
  },
  {
    "name": "icon-card-two",
    "file": "9412d.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/721d5fe486e08571033f.svg"
  },
  {
    "name": "icon-upload",
    "file": "7fcd8.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/098ce28424efe6cb41ce.svg"
  },
  {
    "name": "icon-site",
    "file": "6b95d.svg",
    "category": "导航与方向",
    "src": "./assets/generated/034597b8f09fc1b2af0b.svg"
  },
  {
    "name": "icon-semi-finished",
    "file": "fca04.svg",
    "category": "生产与业务",
    "src": "./assets/generated/760c59e0e4dc52ac2f72.svg"
  },
  {
    "name": "icon-version",
    "file": "5d16f.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/d4a21e60c78142f4ef06.svg"
  },
  {
    "name": "icon-faultRecording",
    "file": "bf8e8.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/bcfe71766082ef8c2061.svg"
  },
  {
    "name": "icon-routine",
    "file": "72926.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/88c1f8a13543d0c11866.svg"
  },
  {
    "name": "icon-detection",
    "file": "84ec2.svg",
    "category": "生产与业务",
    "src": "./assets/generated/22777071709d1c4d9fb5.svg"
  },
  {
    "name": "icon-process",
    "file": "db92a.svg",
    "category": "生产与业务",
    "src": "./assets/generated/14ff2821e4797d1026a8.svg"
  },
  {
    "name": "icon-plane",
    "file": "90d56.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/b5030f68d1fbafb6b23f.svg"
  },
  {
    "name": "icon-equ-group",
    "file": "82e5d.svg",
    "category": "设备与现场",
    "src": "./assets/generated/572396a1c309d0986228.svg"
  },
  {
    "name": "icon-link-interrupt",
    "file": "34ae4.svg",
    "category": "用户与系统",
    "src": "./assets/generated/0b34fc188aadcfc358d6.svg"
  },
  {
    "name": "icon-link",
    "file": "a286f.svg",
    "category": "用户与系统",
    "src": "./assets/generated/52c10d3c87813e65786e.svg"
  },
  {
    "name": "icon-add",
    "file": "cc8a4.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/f0d696ac458843dbc2f6.svg"
  },
  {
    "name": "icon-delete",
    "file": "86786.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/d4b3bb39223e21a7cfb7.svg"
  },
  {
    "name": "icon-import",
    "file": "8ae8f.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/0a1140c387de647c8657.svg"
  },
  {
    "name": "icon-export",
    "file": "5d77a.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/bbb088d582fc2cac20be.svg"
  },
  {
    "name": "icon-centerMill",
    "file": "dec6f.svg",
    "category": "设备与现场",
    "src": "./assets/generated/4110b378930b1e04208a.svg"
  },
  {
    "name": "icon-other",
    "file": "4f465.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/9e4ee9d499dcd745e813.svg"
  },
  {
    "name": "icon-equ-ungroup",
    "file": "a7dc0.svg",
    "category": "设备与现场",
    "src": "./assets/generated/5da89b5c70495639133d.svg"
  },
  {
    "name": "icon-screen",
    "file": "77432.svg",
    "category": "导航与方向",
    "src": "./assets/generated/900d91ef9541b2ff1de2.svg"
  },
  {
    "name": "icon-quality",
    "file": "55412.svg",
    "category": "生产与业务",
    "src": "./assets/generated/49c684faf8bf3f258f3c.svg"
  },
  {
    "name": "icon-right-user",
    "file": "b8e12.svg",
    "category": "用户与系统",
    "src": "./assets/generated/4c3da1b5bbacb26a2835.svg"
  },
  {
    "name": "icon-wrong-user",
    "file": "70738.svg",
    "category": "用户与系统",
    "src": "./assets/generated/5cacf27838e7af3d2dfb.svg"
  },
  {
    "name": "icon-production",
    "file": "f5493.svg",
    "category": "生产与业务",
    "src": "./assets/generated/a4d262ab8f14cb0d8c38.svg"
  },
  {
    "name": "icon-close",
    "file": "9ca32.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/34b0f8eb08b819a1d5c0.svg"
  },
  {
    "name": "icon-hand-drag",
    "file": "ad8cb.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/d1ba7339739ed3341631.svg"
  },
  {
    "name": "icon-refresh",
    "file": "1bb53.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/76093fe5c46a0912564a.svg"
  },
  {
    "name": "icon-search",
    "file": "d2f6b.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/9a39df4816f4d6a8ec86.svg"
  },
  {
    "name": "icon-filter",
    "file": "a2662.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/243b260d1231db7b0c73.svg"
  },
  {
    "name": "icon-square",
    "file": "f5bd1.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/7cccc8d3570e8b8dba93.svg"
  },
  {
    "name": "icon-triangle",
    "file": "8c5c4.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/cc104752cd78368c02bb.svg"
  },
  {
    "name": "icon-cleaner",
    "file": "46009.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/f879810997562aa38763.svg"
  },
  {
    "name": "icon-setting",
    "file": "97d0a.svg",
    "category": "用户与系统",
    "src": "./assets/generated/76522bd4402fd3d5d4aa.svg"
  },
  {
    "name": "icon-tray",
    "file": "82a02.svg",
    "category": "设备与现场",
    "src": "./assets/generated/5c8ed5815e33242783b1.svg"
  },
  {
    "name": "icon-program",
    "file": "6f666.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/c4b9d170b72deed3b8f1.svg"
  },
  {
    "name": "icon-repairs",
    "file": "c4409.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/77698a2ea1bc0ffc82f8.svg"
  },
  {
    "name": "icon-point",
    "file": "217e5.svg",
    "category": "导航与方向",
    "src": "./assets/generated/a599b7785fc3d2c7fef5.svg"
  },
  {
    "name": "icon-work-unit",
    "file": "ceca8.svg",
    "category": "设备与现场",
    "src": "./assets/generated/747400a8c2af089a46d1.svg"
  },
  {
    "name": "icon-help",
    "file": "38179.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/3b0d53fd90432d4f1206.svg"
  },
  {
    "name": "icon-down",
    "file": "ed20e.svg",
    "category": "导航与方向",
    "src": "./assets/generated/e2fdf2f12db739aaf018.svg"
  },
  {
    "name": "icon-up",
    "file": "c95ce.svg",
    "category": "导航与方向",
    "src": "./assets/generated/5805bdf4da60ae1b2512.svg"
  },
  {
    "name": "icon-left",
    "file": "6c24c.svg",
    "category": "导航与方向",
    "src": "./assets/generated/126e213304105cca62ee.svg"
  },
  {
    "name": "icon-right",
    "file": "764f6.svg",
    "category": "导航与方向",
    "src": "./assets/generated/0a3d84ab6639a15c4073.svg"
  },
  {
    "name": "icon-list",
    "file": "84725.svg",
    "category": "导航与方向",
    "src": "./assets/generated/d2614be51a8bb9488ac6.svg"
  },
  {
    "name": "icon-grid",
    "file": "5f020.svg",
    "category": "导航与方向",
    "src": "./assets/generated/d054bbe700f045fabd92.svg"
  },
  {
    "name": "icon-adjust",
    "file": "95f74.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/6b1283a9b9a87a4127a1.svg"
  },
  {
    "name": "icon-calendar",
    "file": "cbd70.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/ec341c1b12db1a242d59.svg"
  },
  {
    "name": "icon-finished",
    "file": "e0592.svg",
    "category": "生产与业务",
    "src": "./assets/generated/5b4bd80489d1b84ea1de.svg"
  },
  {
    "name": "icon-factory",
    "file": "32dc0.svg",
    "category": "设备与现场",
    "src": "./assets/generated/5761215d142ed926f7de.svg"
  },
  {
    "name": "icon-list",
    "file": "bd42b.svg",
    "category": "导航与方向",
    "src": "./assets/generated/e80b5aadedd4c10dc08f.svg"
  },
  {
    "name": "icon-list-success",
    "file": "7e811.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/09245ecc2ebccb202479.svg"
  },
  {
    "name": "icon-check-correct",
    "file": "625ec.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/f6bac115edcf16a3aeba.svg"
  },
  {
    "name": "icon- group",
    "file": "790d6.svg",
    "category": "导航与方向",
    "src": "./assets/generated/99785d2ee0867625ea7b.svg"
  },
  {
    "name": "icon-liuchengsheji",
    "file": "6ecef.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/6651ff943e59874570da.svg"
  },
  {
    "name": "icon-menu-fold-one",
    "file": "8b879.svg",
    "category": "导航与方向",
    "src": "./assets/generated/d308db3ce8dc4b31a739.svg"
  },
  {
    "name": "icon-menu-fold-one",
    "file": "4aac2.svg",
    "category": "导航与方向",
    "src": "./assets/generated/99a144c6542576d06556.svg"
  },
  {
    "name": "icon-trending-down",
    "file": "8e580.svg",
    "category": "导航与方向",
    "src": "./assets/generated/ff1a8b286af59d4e86b3.svg"
  },
  {
    "name": "icon-trending-up",
    "file": "ed184.svg",
    "category": "导航与方向",
    "src": "./assets/generated/a743e23a84ae870cbc08.svg"
  },
  {
    "name": "icon-double-down",
    "file": "14cce.svg",
    "category": "导航与方向",
    "src": "./assets/generated/bcec0247b855d4afdd7f.svg"
  },
  {
    "name": "icon-double-left",
    "file": "4d56f.svg",
    "category": "导航与方向",
    "src": "./assets/generated/295e1862c79075b28ea1.svg"
  },
  {
    "name": "icon-double-up",
    "file": "66fd4.svg",
    "category": "导航与方向",
    "src": "./assets/generated/5775bdbd22614b421c9e.svg"
  },
  {
    "name": "icon- auto",
    "file": "8d1d9.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/9abc51b727f89cf10179.svg"
  },
  {
    "name": "icon- worker",
    "file": "1b939.svg",
    "category": "用户与系统",
    "src": "./assets/generated/ed416ef43175075c5a37.svg"
  },
  {
    "name": "icon-redo",
    "file": "b4df6.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/3c1f6eae1f9cddc688d5.svg"
  },
  {
    "name": "icon-change",
    "file": "53d91.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/50c71b4af1959acadb25.svg"
  },
  {
    "name": "icon-gerenbangong",
    "file": "0c55e.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/90a19b5857c876737ba0.svg"
  },
  {
    "name": "icon-liuchengguanli",
    "file": "8e049.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/8b16151f689d6e20c465.svg"
  },
  {
    "name": "icon-qianduananli 2",
    "file": "c77ec.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/0854a5ed1586f10b56de.svg"
  },
  {
    "name": "icon- time",
    "file": "e115b.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/188f5404787d3188b8a1.svg"
  },
  {
    "name": "icon-huoqu",
    "file": "ff42d.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/43805e673707caec8fe6.svg"
  },
  {
    "name": "icon-off-screen",
    "file": "ee728.svg",
    "category": "导航与方向",
    "src": "./assets/generated/d1686ef2532bb3d22476.svg"
  },
  {
    "name": "icon-full-screen",
    "file": "8cee1.svg",
    "category": "导航与方向",
    "src": "./assets/generated/162320fd44df38f33c15.svg"
  },
  {
    "name": "icon-fravolume-noticeme",
    "file": "7caf0.svg",
    "category": "用户与系统",
    "src": "./assets/generated/365d041139fce887b427.svg"
  },
  {
    "name": "icon-volume-mute",
    "file": "0edf0.svg",
    "category": "用户与系统",
    "src": "./assets/generated/287a23dfd34776df33a5.svg"
  },
  {
    "name": "icon-double-right",
    "file": "a6ed0.svg",
    "category": "导航与方向",
    "src": "./assets/generated/16ec4fb7c7594d424939.svg"
  },
  {
    "name": "icon-sun-one",
    "file": "79af4.svg",
    "category": "用户与系统",
    "src": "./assets/generated/167b4fb55779a6938630.svg"
  },
  {
    "name": "icon-dark-mode",
    "file": "edebd.svg",
    "category": "用户与系统",
    "src": "./assets/generated/6ac21e2a83ff306f2d7f.svg"
  },
  {
    "name": "icon-clear",
    "file": "3f211.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/d4e93f451e2e01b22939.svg"
  },
  {
    "name": "icon-pause-one",
    "file": "994fa.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/2b2425bfc287ab39296b.svg"
  },
  {
    "name": "icon-permissions",
    "file": "ef6bc.svg",
    "category": "用户与系统",
    "src": "./assets/generated/ca8a96b461a22b55ca0c.svg"
  },
  {
    "name": "Group",
    "file": "db45c.svg",
    "category": "导航与方向",
    "src": "./assets/generated/4c9652a9a01d5512eeaa.svg"
  },
  {
    "name": "icon-translate",
    "file": "dc108.svg",
    "category": "用户与系统",
    "src": "./assets/generated/50985908f43e25c877e8.svg"
  },
  {
    "name": "icon- form",
    "file": "984c1.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/e186f42356f6eae1b21e.svg"
  },
  {
    "name": "icon-zaixiankaifa",
    "file": "2e26b.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/c09d7bd1a68dfb8503de.svg"
  },
  {
    "name": "icon-biaodansheji",
    "file": "a0fc1.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/43a1ded565c6f3d87a53.svg"
  },
  {
    "name": "icon-baobiaosheji",
    "file": "e117e.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/0a8923beefafda2ffae5.svg"
  },
  {
    "name": "icon-zhushuju",
    "file": "04d44.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/ac7c83b948677bf7ed98.svg"
  },
  {
    "name": "icon-xiaoxi",
    "file": "debba.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/0d26da27bb90d6fcafd9.svg"
  },
  {
    "name": "icon-xitongjiankong",
    "file": "a6773.svg",
    "category": "用户与系统",
    "src": "./assets/generated/e10e42376434375c4af4.svg"
  },
  {
    "name": "icon-xitongguanli",
    "file": "f3d31.svg",
    "category": "用户与系统",
    "src": "./assets/generated/12b89e759d385bd59d51.svg"
  },
  {
    "name": "icon-load",
    "file": "a1b5f.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/714427d33838d8013bf8.svg"
  },
  {
    "name": "icon-gapanalysis",
    "file": "63058.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/74c617440e54bef040f3.svg"
  },
  {
    "name": "icon-kanban",
    "file": "e8954.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/d4c46e9556e8713599a9.svg"
  },
  {
    "name": "icon-supervisory",
    "file": "55601.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/ead3f2721113d93e5c05.svg"
  },
  {
    "name": "icon-product",
    "file": "e347e.svg",
    "category": "生产与业务",
    "src": "./assets/generated/a9dc987dfacdccd94825.svg"
  },
  {
    "name": "icon-alarm",
    "file": "11fc1.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/d1da8ed7359d11af2d61.svg"
  },
  {
    "name": "icon-extend",
    "file": "97117.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/3d919a17260d8cbed9b6.svg"
  },
  {
    "name": "全局扩大",
    "file": "48e82.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/4c0520f7d43ed990bacc.svg"
  },
  {
    "name": "icon-downArrow",
    "file": "5205a.svg",
    "category": "导航与方向",
    "src": "./assets/generated/45fc5e4ef4885fb3fab9.svg"
  },
  {
    "name": "icon-run",
    "file": "0137a.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/40561267230374950930.svg"
  },
  {
    "name": "icon- bulkexport",
    "file": "738f6.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/099d1ff2455166263770.svg"
  },
  {
    "name": "icon-changeTwo",
    "file": "51662.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/c9518ef8b5bf332f256c.svg"
  },
  {
    "name": "icon-relieveShift",
    "file": "838f2.svg",
    "category": "生产与业务",
    "src": "./assets/generated/29a8ac841ff435dbcd65.svg"
  },
  {
    "name": "icon-switchingDone",
    "file": "42879.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/83a8c9c46b34da50fc9c.svg"
  },
  {
    "name": "icon-changeTwo",
    "file": "7503d.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/ff9010c8888e0e9955f9.svg"
  },
  {
    "name": "icon-inspection",
    "file": "65b69.svg",
    "category": "生产与业务",
    "src": "./assets/generated/64a31af6a0a8f67d2c98.svg"
  },
  {
    "name": "icon-dataArrive",
    "file": "210ca.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/0c27552b675db2452288.svg"
  },
  {
    "name": "icon-checklist",
    "file": "6d495.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/155376a9f01713718e70.svg"
  },
  {
    "name": "icon-folder",
    "file": "d4b5c.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/adf4007ff40b9a960ef5.svg"
  },
  {
    "name": "icon-upKeep",
    "file": "4b12f.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/c128b84d55be0c451e5a.svg"
  },
  {
    "name": "icon-abnormal",
    "file": "83c2c.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/93c6d416d87605c3c67a.svg"
  },
  {
    "name": "icon-AGV",
    "file": "1b8bf.svg",
    "category": "设备与现场",
    "src": "./assets/generated/80fa82bc59d81bd44eae.svg"
  },
  {
    "name": "icon-recover",
    "file": "319ea.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/7d620d7cbbc7cb8adce1.svg"
  },
  {
    "name": "icon-yemiansheji",
    "file": "78660.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/150df3f6d736cece35fb.svg"
  },
  {
    "name": "icon-upDownMill",
    "file": "079ba.svg",
    "category": "设备与现场",
    "src": "./assets/generated/40b032088e0d274c7e2e.svg"
  },
  {
    "name": "icon-hourglass",
    "file": "39f0b.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/2bd7f15bd315513b76a0.svg"
  },
  {
    "name": "icon-leisure",
    "file": "1bdf4.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/67244cfe8f49d8730b20.svg"
  },
  {
    "name": "icon-down-polygon",
    "file": "c5e4b.svg",
    "category": "导航与方向",
    "src": "./assets/generated/63d5a69cae0b57ead9b2.svg"
  },
  {
    "name": "music-rhythm",
    "file": "b2273.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/501e5dfe3233291463c1.svg"
  },
  {
    "name": "icon-home",
    "file": "66a1c.svg",
    "category": "导航与方向",
    "src": "./assets/generated/d721c5998910717169b9.svg"
  },
  {
    "name": "icon- analysis",
    "file": "5747a.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/ca7c821e14f8afaa6997.svg"
  },
  {
    "name": "icon-more",
    "file": "01c24.svg",
    "category": "导航与方向",
    "src": "./assets/generated/37cde1b0889f7a60432a.svg"
  },
  {
    "name": "icon-detail",
    "file": "daa3c.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/e93351c9a133fcbffdb7.svg"
  },
  {
    "name": "icon-xinzhou",
    "file": "04dc8.svg",
    "category": "设备与现场",
    "src": "./assets/generated/0404aa62f5acbd9be25f.svg"
  },
  {
    "name": "icon-orderCompletionStatus",
    "file": "b5a33.svg",
    "category": "生产与业务",
    "src": "./assets/generated/98de60771bf8e6db197d.svg"
  },
  {
    "name": "icon-pointSelection",
    "file": "d813b.svg",
    "category": "导航与方向",
    "src": "./assets/generated/be549841c457e4b1d8b5.svg"
  },
  {
    "name": "icon-doubleRight2",
    "file": "f2d3e.svg",
    "category": "导航与方向",
    "src": "./assets/generated/79713498c6174487d7c7.svg"
  },
  {
    "name": "icon-target",
    "file": "e0f92.svg",
    "category": "导航与方向",
    "src": "./assets/generated/980c053ba5ed54ba4e06.svg"
  },
  {
    "name": "icon-transport",
    "file": "5a4d8.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/5933034a77be737a2de5.svg"
  },
  {
    "name": "icon-collection",
    "file": "eddbb.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/5a7c5898ee06fbf31988.svg"
  },
  {
    "name": "icon-uncollection",
    "file": "a004c.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/ddda0352b2b4fce344c9.svg"
  },
  {
    "name": "icon-file-collection",
    "file": "6342d.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/8a395bd936cc0ad943f8.svg"
  },
  {
    "name": "icon-examine",
    "file": "43bd0.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/e1401a1e1a436426de05.svg"
  },
  {
    "name": "icon-other",
    "file": "11bda.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/2bfe834654b1f011d313.svg"
  },
  {
    "name": "icon-theme",
    "file": "a05f2.svg",
    "category": "用户与系统",
    "src": "./assets/generated/227f6873ea72d9405af6.svg"
  },
  {
    "name": "icon-auto-inspection",
    "file": "fbffc.svg",
    "category": "生产与业务",
    "src": "./assets/generated/c0234add68404c641098.svg"
  },
  {
    "name": "icon-detail-two",
    "file": "0f165.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/95379f8c99e5c5190399.svg"
  },
  {
    "name": "icon-more-two",
    "file": "4201c.svg",
    "category": "导航与方向",
    "src": "./assets/generated/d2716cf8961273beef67.svg"
  },
  {
    "name": "icon-edit",
    "file": "00ff1.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/9f9aedd8b06e414a8679.svg"
  },
  {
    "name": "icon-translate-world",
    "file": "642f2.svg",
    "category": "用户与系统",
    "src": "./assets/generated/36aeafa6e4e57ee283d4.svg"
  },
  {
    "name": "icon-drawings",
    "file": "198ff.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/3869e66a17c8bfc2757f.svg"
  },
  {
    "name": "icon-product technology",
    "file": "1a936.svg",
    "category": "生产与业务",
    "src": "./assets/generated/f67c7d2a72be2533d61d.svg"
  },
  {
    "name": "icon-product ordering",
    "file": "e6e7c.svg",
    "category": "生产与业务",
    "src": "./assets/generated/ed4dfe5556f357e6e3e7.svg"
  },
  {
    "name": "icon-product promotion",
    "file": "dc15b.svg",
    "category": "生产与业务",
    "src": "./assets/generated/ad3e075258ee7065a853.svg"
  },
  {
    "name": "icon-0i-F Plus STEP2",
    "file": "a5d82.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/37414c584c1c75941d99.svg"
  },
  {
    "name": "icon-dispatch",
    "file": "96a50.svg",
    "category": "生产与业务",
    "src": "./assets/generated/b2e669e7eeef10392062.svg"
  },
  {
    "name": "icon-receive",
    "file": "f7863.svg",
    "category": "生产与业务",
    "src": "./assets/generated/b9a583508fa5bafe8ba6.svg"
  },
  {
    "name": "Frame",
    "file": "4a236.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/93ca852f2999880e6ad2.svg"
  },
  {
    "name": "icon_sound",
    "file": "1da0b.svg",
    "category": "用户与系统",
    "src": "./assets/generated/f43f56b55e87258d4673.svg"
  },
  {
    "name": "icon-赞",
    "file": "3214e.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/8bd044555cda788dc35e.svg"
  },
  {
    "name": "icon-踩",
    "file": "39597.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/f6852e49ec354a71d9d3.svg"
  },
  {
    "name": "指出_point-out 1",
    "file": "44e36.svg",
    "category": "导航与方向",
    "src": "./assets/generated/ba72b75587e17a0e0d4e.svg"
  },
  {
    "name": "任务结束taskOver",
    "file": "c7af7.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/b6072736dfd257aa0ccf.svg"
  },
  {
    "name": "任务取消taskCancelled",
    "file": "4aee3.svg",
    "category": "状态与反馈",
    "src": "./assets/generated/4904ebc3431cb4b458e6.svg"
  },
  {
    "name": "注释",
    "file": "530e7.svg",
    "category": "通用操作与文件",
    "src": "./assets/generated/284bf6fbec55886da501.svg"
  }
];

;
/* src/data/logos.js */
// Content catalog: FX_LOGOS
const FX_LOGOS = [
  {
    "name": "FX Logo 01",
    "src": "./assets/generated/41396b365a02b1d96610.svg"
  },
  {
    "name": "FX Logo 02",
    "src": "./assets/generated/af7bf234c8df0eb356ef.svg"
  },
  {
    "name": "FX Logo 03",
    "src": "./assets/generated/174239844ce1bbe13f97.svg"
  },
  {
    "name": "FX Logo 04",
    "src": "./assets/generated/17648a5da9dc29dcb4e7.svg"
  },
  {
    "name": "FX Logo 05",
    "src": "./assets/generated/2639c0a37afb8ff5e53a.svg"
  },
  {
    "name": "FX Logo 06",
    "src": "./assets/generated/602fd82d404281e34fd4.svg"
  },
  {
    "name": "FX Logo 07",
    "src": "./assets/generated/f3d21d7e3de5533d480e.svg"
  },
  {
    "name": "FX Logo 08",
    "src": "./assets/generated/1d1631081e00dc79459b.svg"
  },
  {
    "name": "FX Logo 09",
    "src": "./assets/generated/ba8573648de351b354d0.svg"
  },
  {
    "name": "FX Logo 10",
    "src": "./assets/generated/0f5f7c8ef13b49d8f318.svg"
  },
  {
    "name": "FX Logo 11",
    "src": "./assets/generated/8e9c2b8ec2516430c296.svg"
  },
  {
    "name": "FX Logo 12",
    "src": "./assets/generated/8292ae782d6f30410ba2.svg"
  }
];

;
/* src/data/letters.js */
// Content catalog: LETTER_ASSETS
const LETTER_ASSETS = [
  {
    "name": "A",
    "src": "./assets/generated/0ae8e034b1dfd93fa09f.svg",
    "ratio": 1.215,
    "sourceNode": "4810:1289"
  },
  {
    "name": "B",
    "src": "./assets/generated/8ab592d7f6535c372431.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "C",
    "src": "./assets/generated/f2864e088b1f4128a784.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "D",
    "src": "./assets/generated/47b9acfe33628582aeca.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "E",
    "src": "./assets/generated/ac2172aadd9c0d346d60.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "F",
    "src": "./assets/generated/7e6ce76753cea92c94ec.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "G",
    "src": "./assets/generated/a550b69cdbcfc63d33f9.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "H",
    "src": "./assets/generated/c60529e541ac3dbe3501.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "I",
    "src": "./assets/generated/955f129a23847dd6aba4.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "J",
    "src": "./assets/generated/9e13aa2d3b3b22b0eaa9.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "K",
    "src": "./assets/generated/f8e037cf9beb5040e560.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "L",
    "src": "./assets/generated/2529a527a26659a613ac.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "M",
    "src": "./assets/generated/da8b04bee75f085625dc.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "N",
    "src": "./assets/generated/ba358fc552fa1c813550.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "O",
    "src": "./assets/generated/3a10c6a3c22794687b86.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "P",
    "src": "./assets/generated/aa6e852320375df0e269.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "Q",
    "src": "./assets/generated/c7b05e72520b60f7ff1c.svg",
    "ratio": 0.91324200913242,
    "sourceNode": "4810:1289"
  },
  {
    "name": "R",
    "src": "./assets/generated/b5905b7162d702c9bf85.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "S",
    "src": "./assets/generated/c8209453cb727628fb96.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "T",
    "src": "./assets/generated/539e84062415e8058cb1.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "U",
    "src": "./assets/generated/edc7c8efe853dfa29123.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "V",
    "src": "./assets/generated/9a5c7300ebd34680a5a7.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "W",
    "src": "./assets/generated/949c8ac1df3f96fc9769.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "X",
    "src": "./assets/generated/00667d74944971f8cb53.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "Y",
    "src": "./assets/generated/15d93dc19e3eb107542d.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "Z",
    "src": "./assets/generated/93c7c8ed4f46669189d1.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "i",
    "src": "./assets/generated/4e5a013f5cea8da48feb.svg",
    "ratio": 1.0,
    "sourceNode": "4810:1289"
  },
  {
    "name": "Pro",
    "src": "./assets/generated/737db1c640435de6619e.svg",
    "ratio": 1.9267657323426766,
    "sourceNode": "4810:1289"
  },
  {
    "name": "Se",
    "src": "./assets/generated/0c66fab08ec73ee4b4f9.svg",
    "ratio": 1.4004632292985026,
    "sourceNode": "4810:1289"
  }
];

;
/* src/data/logo-base.js */
// Content catalog: FX_BUILDER_BASE
const FX_BUILDER_BASE = {
  "src": "./assets/generated/5056c436a73118098589.svg",
  "w": 370.544
};

;
/* src/data/components.js */
// Content catalog: FULL_COMPONENT_DOCS
const FULL_COMPONENT_DOCS = [
  {
    "name": "Button-按钮",
    "id": "2757:1979",
    "text": [
      "Button 按钮",
      "组件类型",
      "组件状态",
      "组件样式",
      "基础按钮",
      "按钮状态",
      "按钮主题",
      "按钮尺寸",
      "按钮形状",
      "Default 默认",
      "默认填充按钮",
      "小按钮",
      "Hover 悬停",
      "品牌色按钮",
      "标准按钮",
      "Active 点击",
      "错误色",
      "大按钮",
      "Disabled 不可点击",
      "图标按钮",
      "填充按钮",
      "描边按钮",
      "文字按钮",
      "T",
      "新建任务",
      "上传文件"
    ]
  },
  {
    "name": "Menu-导航菜单",
    "id": "3702:4390",
    "text": [
      "二级标题",
      "一级标题",
      "三级标题",
      "Menu-导航菜单",
      "组件类型",
      "组件状态",
      "单层导航",
      "平铺展开导航",
      "带搜索的侧边导航",
      "弹出式侧边导航",
      "顶部导航",
      "侧边导航",
      "双层收纳导航",
      "菜单",
      "欢迎您，超级管理员",
      "二级选项",
      "Selected",
      "Default",
      "Hover",
      "Disabled",
      "一级菜单",
      "搜索",
      "二级菜单",
      "三级菜单"
    ]
  },
  {
    "name": "Favorites-收藏夹",
    "id": "3673:5717",
    "text": [
      "Favorites-收藏夹",
      "组件类型",
      "顶部导航收藏夹",
      "欢迎您，超级管理员",
      "菜单",
      "菜单收藏夹",
      "设备绑定",
      "设备监控",
      "物联配置",
      "模版管理",
      "设备配置参数维护",
      "程序管理",
      "版本管理",
      "刀具分类维护",
      "刀具管理",
      "基础数据",
      "暂无内容",
      "用于存储用户常用的菜单入口，方便用户快速找到并访问这些高频使用的页面。",
      "基础状态",
      "空状态",
      "Default",
      "Hover",
      "Active"
    ]
  },
  {
    "name": "Form-表单",
    "id": "2757:2827",
    "text": [
      "Form 表单",
      "组件类型",
      "组件状态",
      "组件对齐和布局方式",
      "基础表单",
      "无控制按钮",
      "右对齐",
      "左对齐",
      "重置按钮：",
      "查询按钮：",
      "若实时拉取数据超过400ms建议提供“重置、查询”两个按钮",
      "按钮位置：",
      "固定在右侧右对齐，不能向左补位，优先与筛选器放置同一行，空间不够另起一行放于最右侧",
      "断点设置：",
      "顶部对齐",
      "纵向布局",
      "横向布局",
      "必填",
      "表单校验状态",
      "动态增减表单",
      "内容提示",
      "输入框",
      "请输入内容",
      "建议不超过六个字",
      "*",
      "失败",
      "警告",
      "成功",
      "带失败图标",
      "带警告图标",
      "带成功图标",
      "多文本行",
      "请输入更多内容",
      "单选选择器",
      "请选择内容",
      "带按钮输入框",
      "绑定",
      "带单位输入框",
      "RMB",
      "选择器",
      "多选选择器",
      "标签",
      "多选框",
      "开关",
      "输入框描述",
      "额外提示语，文字过多时输入框宽度折行",
      "名称",
      "工单编号",
      "设备",
      "维修状态",
      "查询",
      "维修人",
      "重置",
      "展开",
      "确定",
      "取消"
    ]
  },
  {
    "name": "Tabs-选项卡",
    "id": "2757:3195",
    "text": [
      "Tabs 选项卡",
      "用于承载同一层级下不同页面或类别的组件，方便用户在同一个页面框架下进行快速切换。",
      "组件类型",
      "默认选项卡",
      "顶部",
      "左侧",
      "基础状态",
      "不同位置组件",
      "图标选项卡",
      "增减选项卡",
      "默认选项",
      "Selected",
      "Hover",
      "Default",
      "Disabled",
      "Active"
    ]
  },
  {
    "name": "TopTabs-顶部标签页",
    "id": "2757:3289",
    "text": [
      "Top Tabs 顶部标签页",
      "用于承载同一层级下不同页面或类别的组件，方便用户在同一个页面框架下进行快速切换。",
      "组件类型",
      "默认选项卡",
      "基础状态",
      "Default",
      "Selected",
      "Hover",
      "欢迎您，超级管理员",
      "首页",
      "工单管理",
      "设备维护看板",
      "设备点检",
      "设备保养"
    ]
  },
  {
    "name": "Badge-徽标",
    "id": "2757:3515",
    "text": [
      "Badge 徽标",
      "组件类型",
      "红点样式徽标",
      "数字样式徽标",
      "自定义样式徽标",
      "描边按钮",
      "2",
      "新功能",
      "99",
      "NEW",
      "99+"
    ]
  },
  {
    "name": "Tag-标签",
    "id": "2757:3552",
    "text": [
      "Tag 标签",
      "组件类型",
      "组件状态",
      "组件大小",
      "基础标签",
      "不同主题",
      "标签提供3种尺寸，宽度依照内容自适应",
      "标签失效态，失效可以删除",
      "图标标签",
      "可删除或添加标签",
      "可选择标签",
      "默认标签",
      "线框标签",
      "Hover",
      "Normal",
      "outline",
      "light-outline",
      "默认",
      "主题",
      "成功",
      "警告",
      "危险",
      "Active激活输入框",
      "Disabled",
      "请输入内容｜"
    ]
  },
  {
    "name": "Swiper-轮播框",
    "id": "2757:3705",
    "text": [
      "Swiper轮播框",
      "组件类型",
      "组件布局",
      "组件状态",
      "数字指示器 在内容下",
      "1",
      "标题一",
      "标题二",
      "标题三",
      "标题一（标题多的时候采用这种方式）",
      "标题二（标题与标题间距是24px）",
      "标题四（超出内容渐变）",
      "1/4"
    ]
  },
  {
    "name": "Tooltip-文字提示",
    "id": "2757:3858",
    "text": [
      "Tooltip 文字提示",
      "组件类型",
      "组件出现位置",
      "组件主题",
      "带箭头的文字提示",
      "鼠标移入时出现，移除时消失。不承载任何操作",
      "默认",
      "警告色",
      "品牌色",
      "危险色",
      "成功色",
      "亮色",
      "不带箭头的文字提示",
      "跟随鼠标的文字提示",
      "文字内容文字内容文字内容文字内容文字内容文字内容",
      "文字内容文字内容文字内容",
      "LT",
      "BL",
      "TOP",
      "BOTTOM",
      "TR",
      "BR",
      "RT",
      "RIGHT",
      "LEFT",
      "RB",
      "LB",
      "用于文字提示的气泡框",
      "与气泡区别是有宽度限制"
    ]
  },
  {
    "name": "Input-输入框",
    "id": "2757:4014",
    "text": [
      "Input 输入框",
      "组件类型",
      "组件状态",
      "基础输入框",
      "自动关联选项的输入框",
      "基础状态",
      "密码输入框",
      "可清空内容输入框",
      "组合输入框",
      "前后置标签输入框",
      "用于承载用户信息录入的文本框，常用于表单、对话框等场景，对不同内容的信息录入，可拓展形成多种信息录入形式。",
      "请输入内容",
      "●●●●●●●",
      "1234567",
      "请输入",
      ".com",
      "有限制的输入内容",
      "5/150",
      "Hover",
      "Focus",
      "Disabled",
      "Default",
      "请输入内容｜",
      "韩烁｜",
      "额外提示语，文字过多时输入框宽度折行",
      "韩烁\n          中午吃了三个饺子",
      "韩烁\n          建议这里最多放8个选项"
    ]
  },
  {
    "name": "Radio-单选框",
    "id": "2757:4120",
    "text": [
      "Radio 单选框",
      "组件类型",
      "组件状态",
      "组件大小",
      "基础单选",
      "按钮单选框(小)",
      "按钮单选框(常规)",
      "按钮单选框(大)",
      "横排样式",
      "竖排样式",
      "胶囊样式单选框",
      "单选框代表从一组互斥的选项中仅选择一个选项",
      "未选中",
      "禁用未选中",
      "禁用已选中",
      "A",
      "这是一个文字较多的选项A",
      "C",
      "这是一个文字较多的选项C",
      "D",
      "这是一个文字较多的选项D",
      "已选中",
      "悬浮态",
      "B",
      "这是一个文字较多的选项B",
      "选项二",
      "选项三",
      "选项四",
      "选项五",
      "选项六",
      "选项一",
      "选中",
      "悬浮",
      "未选禁用",
      "选中禁用"
    ]
  },
  {
    "name": "Checkbox-多选框",
    "id": "2783:4353",
    "text": [
      "Checkbox 多选框",
      "组件类型",
      "组件状态",
      "基础多选框",
      "组合多选框",
      "多选框是一个选择控件，允许用户通过单击在选中和未选中之间切换。",
      "半选",
      "禁用半选",
      "多选项",
      "已选中",
      "禁用已选中",
      "未选中",
      "禁用未选中",
      "悬浮"
    ]
  },
  {
    "name": "Select-选择器",
    "id": "2757:4413",
    "text": [
      "Select 选择器",
      "组件类型",
      "组件状态",
      "组件大小",
      "单选选择器",
      "带搜索单选选择器",
      "选择器输入框状态",
      "下拉选项最好控制在8个以内，超出用滚动条展示",
      "小尺寸",
      "中尺寸（默认）",
      "大尺寸",
      "多选选择器",
      "多选选择器状态",
      "分割线分组选择器",
      "用于收纳大量选项的信息录入类组件。",
      "请选择内容",
      "选择器选项",
      "已选择内容",
      "标签",
      "请输入内容",
      "Hover",
      "已选择内容/Hover",
      "Focus",
      "已选择内容/Focus",
      "Disabled",
      "已选择内容/Disabled",
      "Normal",
      "已选择内容/Normal",
      "搜索",
      "分组"
    ]
  },
  {
    "name": "Cascader-级联选择器",
    "id": "2757:4631",
    "text": [
      "Cascader 级联选择器",
      "组件类型",
      "组件状态",
      "组件大小",
      "级联选择器适用于有清晰层级结构的数据集合，用户可以通过逐级查看并选择。一般而言，级联选择器包括：选择器和级联。",
      "单选级联选择器",
      "请选择内容",
      "一级选项",
      "二级选项",
      "小尺寸",
      "中尺寸（默认）",
      "大尺寸",
      "菜单层级数量",
      "三级选项",
      "级联选择器输入框状态",
      "级联选择器菜单项状态",
      "多选级联选择器",
      "标签",
      "已选择内容",
      "请输入内容",
      "Hover",
      "Active",
      "Select",
      "已选择内容/Hover",
      "Focus",
      "已选择内容/Focus",
      "Disabled",
      "已选择内容/Disabled",
      "Normal",
      "已选择内容/Normal"
    ]
  },
  {
    "name": "Tree-树选择",
    "id": "2757:4962",
    "text": [
      "Tree 树选择",
      "组件类型",
      "比起级联选择，把横向延伸改成纵向延伸，只用一个下拉框解决问题。适用于二三级菜单比较少的情况。",
      "单选树选择",
      "多选树选择",
      "浙江",
      "华东区域",
      "浙江省",
      "杭州",
      "嘉兴",
      "华南区域",
      "华北区域"
    ]
  },
  {
    "name": "Tree-树结构",
    "id": "2757:5023",
    "text": [
      "Tree 树结构",
      "组件类型",
      "组件状态",
      "用于承载有父子关系的结构化内容，提供内容层级的展示。",
      "基础树",
      "一级树",
      "二级树",
      "三级树",
      "Hover",
      "Active",
      "Normal",
      "Disabled"
    ]
  },
  {
    "name": "Switch-开关",
    "id": "2757:5240",
    "text": [
      "Switch 开关",
      "组件类型",
      "组件状态",
      "用于两个互斥选项，用来打开或关闭选项的选择控件。",
      "基础开关",
      "默认",
      "禁用"
    ]
  },
  {
    "name": "Stepper-步进器",
    "id": "2757:5256",
    "text": [
      "Stepper 步进器",
      "组件类型",
      "组件状态",
      "常规步进器",
      "带提示说明步进器",
      "步进器",
      "1",
      "1 |",
      "辅助说明",
      "请输入5-15之间的数值",
      "Normal",
      "Hover",
      "Focus",
      "Disabled"
    ]
  },
  {
    "name": "Slider-滑动输入条",
    "id": "2757:5328",
    "text": [
      "Slider 滑动输入条",
      "组件类型",
      "组件状态",
      "滑块（滑动型输入器），是帮助用户在连续或间断的区间内，通过滑动来选择合适数值（一个数值或范围数值）的控件。",
      "水平带刻度数字输入框单游标滑块",
      "0",
      "100",
      "50",
      "水平带刻度年龄单游标滑块",
      "10岁",
      "20岁",
      "30岁",
      "40岁",
      "50岁",
      "水平带刻度数字输入框双游标滑块",
      "20",
      "-",
      "Normal",
      "Hover",
      "Active",
      "Disabled"
    ]
  },
  {
    "name": "Transfer-穿梭框",
    "id": "2757:5430",
    "text": [
      "Transfer 穿梭框",
      "组件类型",
      "组件状态",
      "以直观的方式在两栏中移动选项元素，是对选项进行单个或批量移动从而完成挑选的数据容器。左栏是“源”，右边是“目标”。",
      "默认状态",
      "Hover",
      "Disabled",
      "选中",
      "穿梭后",
      "选项合集（20项）",
      "选项1",
      "选项2",
      "选项3",
      "选项4",
      "选项5",
      "选项6",
      "选项7",
      "选项8",
      "选项合集（0项）",
      "选项9",
      "选项合集（1项）"
    ]
  },
  {
    "name": "Upload-上传",
    "id": "2776:12426",
    "text": [
      "Upload 上传",
      "组件类型",
      "组件状态",
      "上传组件允许用户传输文件或提交自己的内容",
      "基础上传",
      "拖拽上传",
      "批量上传文件",
      "批量上传图片",
      "输入框文件上传",
      "图片上传",
      "搜索",
      "额外提示语",
      "还未选择文件",
      "点击上传 / 拖拽到此区域",
      "释放鼠标",
      "建议尺寸900*400，最多9张，单个图片不超过10M。",
      "上传图片",
      "错误文案提示！",
      "支持批量上传文件，文件格式不限，最多只能上传5份文件。",
      "点击上方“选择文件”或将文件拖拽到此区域",
      "文件名",
      "大小",
      "状态",
      "操作",
      "文件名称.jpg",
      "Default",
      "Hover",
      "Active",
      "拖拽中",
      "上传中",
      "上传前",
      "上传成功",
      "上传成功后Hover",
      "上传失败",
      "文件名称.pdf",
      "删除",
      "文件大小:8M",
      "上传日期：2023/01/01 08:30:00",
      "重新上传",
      "文件名.txt",
      "2M",
      "待上传",
      "上传50%",
      "文件格式有误",
      "上传中80%",
      "80%",
      "取消上传"
    ]
  },
  {
    "name": "Message-全局提示",
    "id": "2757:6515",
    "text": [
      "Message 全局提示",
      "组件类型",
      "对用户的操作作出轻量的全局反馈。",
      "常规全局提示",
      "带关闭按钮全局提示",
      "文案内容尽量简洁：20个字以内",
      "从页面顶部出现，2-3秒后消失",
      "多用于系统级通知的被动处理，常伴随页面的变化",
      "成功提示文案！",
      "警告提示文案！",
      "文案输入区域最长显示文案内容20个字以内",
      "错误提示文案！"
    ]
  },
  {
    "name": "Notification-消息通知",
    "id": "2757:6585",
    "text": [
      "Notification 消息通知",
      "组件类型",
      "组件主题",
      "轻量级的全局消息提示和确认机制，出现和消失时需要有缓动动画。",
      "基础消息通知",
      "默认",
      "成功",
      "警告",
      "错误通知",
      "带操作消息通知",
      "通知的标题十个字内",
      "通知的内容",
      "普通通知",
      "成功通知",
      "警告通知",
      "确认删除",
      "取消"
    ]
  },
  {
    "name": "Alert-警告",
    "id": "2757:6638",
    "text": [
      "Alert 警告",
      "组件类型",
      "警告条用于承载需要用户注意的信息。",
      "基础警告",
      "带关闭或自定义操作警告",
      "提示文案，常规提示",
      "不再提示",
      "知道了"
    ]
  },
  {
    "name": "Loading-加载中",
    "id": "2757:6676",
    "text": [
      "Loading 加载中",
      "组件类型",
      "组件大小",
      "在网络较慢或数据较多时，表示数据正在加载的状态。",
      "图标加载",
      "小（弹窗/小卡片）",
      "中（表格/卡片）",
      "大（表格/卡片）",
      "图标文字加载",
      "文字加载",
      "加载中..."
    ]
  },
  {
    "name": "Data Zoom 数据区域缩放组件",
    "id": "3170:4177",
    "text": [
      "Data Zoom 数据区域缩放组件",
      "组件类型",
      "组件状态",
      "控制图表显示范围。",
      "横向数据区域缩放组件",
      "纵向数据区域缩放组件",
      "纵向",
      "横向",
      "20",
      "50",
      "Hover",
      "Normal"
    ]
  },
  {
    "name": "Progress-进度条",
    "id": "2757:6707",
    "text": [
      "Progress 进度条",
      "组件类型",
      "组件状态",
      "展示操作的当前进度。",
      "线性进度条",
      "进行中",
      "进度完成",
      "进度中断",
      "发生错误",
      "80%"
    ]
  },
  {
    "name": "DatePicker-日期选择器",
    "id": "2757:6738",
    "text": [
      "DatePicker 日期选择器",
      "组件类型",
      "组件状态",
      "用于选择某一具体日期或某一段日期区间",
      "年份选择",
      "2023",
      "2020-2029",
      "2022年",
      "2025年",
      "2028年",
      "2020年",
      "2023年",
      "2026年",
      "2029年",
      "2021年",
      "2024年",
      "2027年",
      "日期时间选择输入框交互状态",
      "月份选择",
      "日期选择",
      "日期时间选择",
      "日期区间选择",
      "日期时间区间选择",
      "2023/05/05",
      "2023/05",
      "2023年 1月",
      "1月",
      "4月",
      "7月",
      "10月",
      "2月",
      "5月",
      "8月",
      "11月",
      "3月",
      "6月",
      "9月",
      "12月",
      "2023年 5月",
      "1",
      "30",
      "13",
      "六",
      "25",
      "4",
      "16",
      "28",
      "7",
      "日",
      "19",
      "10",
      "三",
      "22",
      "2",
      "14",
      "26",
      "5",
      "8",
      "一",
      "20",
      "11",
      "四",
      "17",
      "29",
      "23",
      "3",
      "15",
      "27",
      "6",
      "18",
      "31",
      "9",
      "二",
      "21",
      "12",
      "五",
      "24",
      "今天",
      "2023/05/05 13:24:15",
      "13 : 24 ：15",
      "搜索",
      "2023/05/11 13:24:15",
      "当前时间",
      "2023/05/20 - 2023/06/05",
      "2023年 6月",
      "- 2023/06/05 13:24:15",
      "请选择日期时间",
      "Hover",
      "Active默认展开为日期选项，未hover日期面板",
      "Hover日期面板",
      "Select日期",
      "Normal",
      "结束"
    ]
  },
  {
    "name": "Popconfirm-气泡卡片",
    "id": "2757:7826",
    "text": [
      "Popconfirm 气泡卡片",
      "组件类型",
      "组件出现位置",
      "组件大小",
      "组件主题",
      "标题气泡确认框",
      "带icon的标题气泡确认框",
      "默认",
      "警告",
      "危险",
      "标题文字描述气泡确认框",
      "纯文本+标题确认框",
      "基础纯文本气泡框",
      "上方出现",
      "最小宽度160px",
      "建议宽度360px",
      "下方出现",
      "左侧出现",
      "右侧出现",
      "纯文本+链接气泡框",
      "确认",
      "取消",
      "基础气泡确认框文案示意文字按钮",
      "标题+文字描述+确认的气泡框",
      "160px",
      "带描述的气泡框，建议气泡框的宽度为360px",
      "基础纯文本气泡框文案示意",
      "纯文本气泡框示意",
      "链接文本",
      "气泡确认框通常用于不会造成严重后果的二次确认场景，其会在点击元素上弹出浮层进行提示确认。气泡确认框没有蒙层，点击确认框以外的区域即可关闭。",
      "鼠标点击/移入时出现，适合文字较多的情况，可以承载相应的操作"
    ]
  },
  {
    "name": "Table-表格",
    "id": "2757:8089",
    "text": [
      "Table 表格",
      "表格常用于展示同类结构下的多种数据，易于组织、对比和分析等，并可对数据进行搜索、筛选、排序等操作。一般包括表头、数据行和表尾三部分",
      "组件类型",
      "组件状态",
      "基础表格",
      "Hover态",
      "行列合并表格",
      "固定表头表格",
      "固定头部表格",
      "固定尾部表格",
      "固定头尾表格",
      "展开收起表格",
      "常见元素Hover态",
      "可拖动排序表格",
      "斑马纹表格",
      "项目名称",
      "标签",
      "操作",
      "SV100",
      "管理",
      "共110项数据",
      "5条/页",
      "11",
      "/20页",
      "1",
      "2",
      "3",
      "4",
      "5",
      "...",
      "跳至",
      "展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容展开的内容",
      "https://www.bj-fanuc.com.cn/",
      "这个是北京发那科的官网",
      "2022-12-08 15:31:00"
    ]
  },
  {
    "name": "Popup-弹窗",
    "id": "2757:9844",
    "text": [
      "Popup 弹窗",
      "组件类型",
      "标准弹窗",
      "最小高度200px，建议最大高度560px，超出使用滑动条，滑动条不超过一屏半。",
      "小弹窗（560px宽）",
      "取消",
      "确定",
      "大弹窗（960px宽）",
      "中弹窗（720px宽）"
    ]
  },
  {
    "name": "Drawer-抽屉",
    "id": "2757:9899",
    "text": [
      "Drawer 抽屉",
      "组件类型",
      "组件尺寸",
      "带蒙层的抽屉",
      "大尺寸",
      "中尺寸",
      "小尺寸",
      "不带蒙层的抽屉",
      "标题名称",
      "取消",
      "确认提交"
    ]
  }
];

;
/* src/data/button-examples.js */
// Content catalog: EXACT_BUTTON_HTML
const EXACT_BUTTON_HTML = "<div style=\"background:white;overflow:hidden;position:relative;border-radius:8px;width:100%;height:100%\" id=\"exactButtonArtwork\" data-node-id=\"2649:4806\" data-name=\"Button-按钮\">\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:600;line-height:normal;left:96px;font-style:normal;font-size:48px;color:rgba(0,0,0,0.9);top:80px;white-space:nowrap\" data-node-id=\"2649:4807\">\n        Button 按钮\n      </p>\n      <div style=\"position:absolute;background:#e7e7e7;height:1px;left:96px;top:211px;width:1248px\" data-node-id=\"2649:4808\"></div>\n      <div style=\"position:absolute;background:#e7e7e7;height:1px;left:96px;top:686px;width:1248px\" data-node-id=\"2649:4809\"></div>\n      <div style=\"position:absolute;background:#e7e7e7;height:1px;left:96px;top:1181px;width:1248px\" data-node-id=\"2649:4810\"></div>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:500;line-height:normal;left:96px;font-style:normal;font-size:36px;color:rgba(0,0,0,0.9);top:276px;white-space:nowrap\" data-node-id=\"2649:4811\">\n        组件类型\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:500;line-height:normal;left:96px;font-style:normal;font-size:36px;color:rgba(0,0,0,0.9);top:751px;white-space:nowrap\" data-node-id=\"2649:4812\">\n        组件状态\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:500;line-height:normal;left:96px;font-style:normal;font-size:36px;color:rgba(0,0,0,0.9);top:1246px;white-space:nowrap\" data-node-id=\"2649:4813\">\n        组件样式\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:500;line-height:28px;left:96px;font-style:normal;font-size:20px;color:rgba(0,0,0,0.9);top:390px;white-space:nowrap\" data-node-id=\"2649:4814\">\n        基础按钮\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:500;line-height:28px;left:96px;font-style:normal;font-size:20px;color:rgba(0,0,0,0.9);top:865px;white-space:nowrap\" data-node-id=\"2649:4815\">\n        按钮状态\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:500;line-height:28px;left:96px;font-style:normal;font-size:20px;color:rgba(0,0,0,0.9);top:1938px;white-space:nowrap\" data-node-id=\"2649:4816\">\n        按钮主题\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:500;line-height:28px;left:96px;font-style:normal;font-size:20px;color:rgba(0,0,0,0.9);top:1360px;white-space:nowrap\" data-node-id=\"2649:4817\">\n        按钮尺寸\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:500;line-height:28px;left:96px;font-style:normal;font-size:20px;color:rgba(0,0,0,0.9);top:1622px;white-space:nowrap\" data-node-id=\"2649:4818\">\n        按钮形状\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;left:96px;font-style:normal;font-size:14px;color:rgba(0,0,0,0.6);top:922px;white-space:nowrap\" data-node-id=\"2649:4819\">\n        Default 默认\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;left:96px;font-style:normal;font-size:14px;color:rgba(0,0,0,0.6);top:1995px;white-space:nowrap\" data-node-id=\"2649:4820\">\n        默认填充按钮\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;left:96px;font-style:normal;font-size:14px;color:rgba(0,0,0,0.6);top:1415px;white-space:nowrap\" data-node-id=\"2649:4821\">\n        小按钮\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;left:96px;font-style:normal;font-size:14px;color:rgba(0,0,0,0.6);top:978px;white-space:nowrap\" data-node-id=\"2649:4822\">\n        Hover 悬停\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;left:96px;font-style:normal;font-size:14px;color:rgba(0,0,0,0.6);top:2051px;white-space:nowrap\" data-node-id=\"2649:4823\">\n        品牌色按钮\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;left:96px;font-style:normal;font-size:14px;color:rgba(0,0,0,0.6);top:1467px;white-space:nowrap\" data-node-id=\"2649:4824\">\n        标准按钮\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;left:96px;font-style:normal;font-size:14px;color:rgba(0,0,0,0.6);top:1034px;white-space:nowrap\" data-node-id=\"2649:4825\">\n        Active 点击\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;left:96px;font-style:normal;font-size:14px;color:rgba(0,0,0,0.6);top:2107px;white-space:nowrap\" data-node-id=\"2649:4826\">\n        错误色\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;left:96px;font-style:normal;font-size:14px;color:rgba(0,0,0,0.6);top:1527px;white-space:nowrap\" data-node-id=\"2649:4827\">\n        大按钮\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;left:96px;font-style:normal;font-size:14px;color:rgba(0,0,0,0.6);top:1090px;white-space:nowrap\" data-node-id=\"2649:4828\">\n        Disabled 不可点击\n      </p>\n      <p style=\"overflow-wrap:break-word;position:absolute;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:500;line-height:28px;left:96px;font-style:normal;font-size:20px;color:rgba(0,0,0,0.9);top:538px;white-space:nowrap\" data-node-id=\"2649:4829\">\n        图标按钮\n      </p>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:96px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:442px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4830\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4831\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:200px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1462px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4832\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4833\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:96px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1674px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4834\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4835\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;align-items:center;left:96px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1730px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4836\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4837\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:96px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1786px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4838\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4839\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:96px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1842px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4840\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4841\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:320px;padding-left:12px;padding-right:12px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1674px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4842\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4843\">\n          T\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;align-items:center;left:320px;padding-left:12px;padding-right:12px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1730px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4844\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4845\">\n          T\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:320px;padding-left:12px;padding-right:12px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1786px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4846\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4847\">\n          T\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:320px;padding-left:12px;padding-right:12px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1842px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4848\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4849\">\n          T\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:377px;padding-left:12px;padding-right:12px;padding-top:5px;padding-bottom:5px;border-radius:20px;top:1674px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4850\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4851\">\n          T\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;align-items:center;left:377px;padding-left:12px;padding-right:12px;padding-top:5px;padding-bottom:5px;border-radius:20px;top:1730px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4852\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4853\">\n          T\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:377px;padding-left:12px;padding-right:12px;padding-top:5px;padding-bottom:5px;border-radius:20px;top:1786px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4854\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4855\">\n          T\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:377px;padding-left:12px;padding-right:12px;padding-top:5px;padding-bottom:5px;border-radius:20px;top:1842px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4856\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4857\">\n          T\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:208px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:20px;top:1674px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4858\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4859\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;align-items:center;left:208px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:20px;top:1730px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4860\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4861\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:208px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:20px;top:1786px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4862\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4863\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:208px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:20px;top:1842px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4864\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4865\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:200px;padding-left:24px;padding-right:24px;padding-top:9px;padding-bottom:9px;border-radius:3px;top:1518px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4866\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4867\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:200px;padding-left:8px;padding-right:8px;padding-top:3px;padding-bottom:3px;border-radius:3px;top:1414px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4868\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:20px;font-style:normal;position:relative;flex-shrink:0;font-size:12px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4869\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:204px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:2046px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4870\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4871\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ff4530;align-content:stretch;display:flex;align-items:center;left:204px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:2102px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4872\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(255,255,255,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4873\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;gap:8px;align-items:center;left:96px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:590px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4874\" data-name=\"填充按钮\" type=\"button\" class=\"figma-native-button\">\n        <div style=\"position:relative;flex-shrink:0;width:16px;height:16px\" data-node-id=\"2649:4875\" data-name=\"icon_加\">\n          <img alt=\"\" style=\"position:absolute;display:block;inset:0;max-width:none;width:100%;height:100%\" src=\"./assets/generated/7016c04956879a415208.svg\">\n        </div>\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4876\">\n          新建任务\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;gap:8px;align-items:center;left:480px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:590px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4877\" data-name=\"填充按钮\" type=\"button\" class=\"figma-native-button\">\n        <div style=\"position:relative;flex-shrink:0;width:16px;height:16px\" data-node-id=\"2649:4878\" data-name=\"icon_加\">\n          <img alt=\"\" style=\"position:absolute;display:block;inset:0;max-width:none;width:100%;height:100%\" src=\"./assets/generated/7016c04956879a415208.svg\">\n        </div>\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4879\">\n          新建任务\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:368px;padding:8px;border-radius:3px;top:590px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4880\" data-name=\"填充按钮\" type=\"button\" class=\"figma-native-button\">\n        <div style=\"position:relative;flex-shrink:0;width:16px;height:16px\" data-node-id=\"2649:4881\" data-name=\"icon_加\">\n          <img alt=\"\" style=\"position:absolute;display:block;inset:0;max-width:none;width:100%;height:100%\" src=\"./assets/generated/7016c04956879a415208.svg\">\n        </div>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:424px;padding:8px;border-radius:20px;top:590px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4882\" data-name=\"填充按钮\" type=\"button\" class=\"figma-native-button\">\n        <div style=\"position:relative;flex-shrink:0;width:16px;height:16px\" data-node-id=\"2649:4883\" data-name=\"icon_加\">\n          <img alt=\"\" style=\"position:absolute;display:block;inset:0;max-width:none;width:100%;height:100%\" src=\"./assets/generated/7016c04956879a415208.svg\">\n        </div>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;gap:8px;align-items:center;left:232px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:590px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4884\" data-name=\"填充按钮\" type=\"button\" class=\"figma-native-button\">\n        <div style=\"position:relative;flex-shrink:0;width:16px;height:16px\" data-node-id=\"2649:4885\" data-name=\"icon_上传\">\n          <img alt=\"\" style=\"position:absolute;display:block;inset:0;max-width:none;width:100%;height:100%\" src=\"./assets/generated/9446922c82597675e29a.svg\">\n        </div>\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4886\">\n          上传文件\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;align-items:center;left:208px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:442px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4887\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4888\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;align-items:center;left:204px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1990px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4889\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4890\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;align-items:center;left:328px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1462px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4891\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4892\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;align-items:center;left:328px;padding-left:24px;padding-right:24px;padding-top:9px;padding-bottom:9px;border-radius:3px;top:1518px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4893\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4894\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;align-items:center;left:328px;padding-left:8px;padding-right:8px;padding-top:3px;padding-bottom:3px;border-radius:3px;top:1414px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4895\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:20px;font-style:normal;position:relative;flex-shrink:0;font-size:12px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4896\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#ff4530;border-style:solid;align-content:stretch;display:flex;align-items:center;left:316px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:2102px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4897\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:#ff4530;text-align:center;white-space:nowrap\" data-node-id=\"2649:4898\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:320px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:442px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4899\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4900\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:461px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:917px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4907\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4908\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:316px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1990px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4909\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4910\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:456px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1462px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4911\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4912\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:456px;padding-left:24px;padding-right:24px;padding-top:9px;padding-bottom:9px;border-radius:3px;top:1518px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4915\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4916\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:456px;padding-left:8px;padding-right:8px;padding-top:3px;padding-bottom:3px;border-radius:3px;top:1414px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4919\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:20px;font-style:normal;position:relative;flex-shrink:0;font-size:12px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4920\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#dcdcdc;border-style:solid;align-content:stretch;display:flex;align-items:center;left:461px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:973px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4923\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4924\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#b38c00;border-style:solid;align-content:stretch;display:flex;align-items:center;left:316px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:2046px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4927\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:#b38c00;text-align:center;white-space:nowrap\" data-node-id=\"2649:4928\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;border-width:1px;border-color:#c5c5c5;border-style:solid;align-content:stretch;display:flex;align-items:center;left:461px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1029px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4929\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4930\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#f3f3f3;border-width:1px;border-color:#e7e7e7;border-style:solid;align-content:stretch;display:flex;align-items:center;left:461px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1085px;font:inherit;cursor:pointer;appearance:none;text-align:center;\" data-node-id=\"2649:4935\" type=\"button\" class=\"figma-native-button\" disabled=\"\" aria-disabled=\"true\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.26);text-align:center;white-space:nowrap\" data-node-id=\"2649:4936\">\n          描边按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:428px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1990px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4945\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4946\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:428px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:2046px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4947\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:#b38c00;text-align:center;white-space:nowrap\" data-node-id=\"2649:4948\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:428px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:2102px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4961\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:#ff4530;text-align:center;white-space:nowrap\" data-node-id=\"2649:4962\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:432px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:442px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4965\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4966\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:573px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:917px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4967\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4968\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:584px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1462px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4969\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4970\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:584px;padding-left:24px;padding-right:24px;padding-top:9px;padding-bottom:9px;border-radius:3px;top:1518px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4971\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4972\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:584px;padding-left:8px;padding-right:8px;padding-top:3px;padding-bottom:3px;border-radius:3px;top:1414px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4973\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:20px;font-style:normal;position:relative;flex-shrink:0;font-size:12px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4974\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:573px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:973px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4975\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:#ffd702;text-align:center;white-space:nowrap\" data-node-id=\"2649:4976\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:573px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1029px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4977\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:#d9b100;text-align:center;white-space:nowrap\" data-node-id=\"2649:4978\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;align-content:stretch;display:flex;align-items:center;left:573px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1085px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4979\" type=\"button\" class=\"figma-native-button\" disabled=\"\" aria-disabled=\"true\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.26);text-align:center;white-space:nowrap\" data-node-id=\"2649:4980\">\n          文字按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffd702;align-content:stretch;display:flex;align-items:center;left:237px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:917px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4981\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4982\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#ffe62b;align-content:stretch;display:flex;align-items:center;left:237px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:973px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4983\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4984\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#fffea6;align-content:stretch;display:flex;align-items:center;left:237px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1085px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4985\" type=\"button\" class=\"figma-native-button\" disabled=\"\" aria-disabled=\"true\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.26);text-align:center;white-space:nowrap\" data-node-id=\"2649:4986\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#d9b100;align-content:stretch;display:flex;align-items:center;left:237px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1029px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4987\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4988\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#dcdcdc;align-content:stretch;display:flex;align-items:center;left:349px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:917px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4989\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4990\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#e7e7e7;align-content:stretch;display:flex;align-items:center;left:349px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:973px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4991\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4992\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#c5c5c5;align-content:stretch;display:flex;align-items:center;left:349px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1029px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4993\" type=\"button\" class=\"figma-native-button\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.9);text-align:center;white-space:nowrap\" data-node-id=\"2649:4994\">\n          填充按钮\n        </p>\n      </button>\n      <button style=\"position:absolute;background:#f3f3f3;align-content:stretch;display:flex;align-items:center;left:349px;padding-left:16px;padding-right:16px;padding-top:5px;padding-bottom:5px;border-radius:3px;top:1085px;font:inherit;cursor:pointer;appearance:none;text-align:center;border:0;\" data-node-id=\"2649:4995\" type=\"button\" class=\"figma-native-button\" disabled=\"\" aria-disabled=\"true\">\n        <p style=\"overflow-wrap:break-word;font-family:&quot;PingFang SC&quot;,sans-serif;font-weight:400;line-height:22px;font-style:normal;position:relative;flex-shrink:0;font-size:14px;color:rgba(0,0,0,0.4);text-align:center;white-space:nowrap\" data-node-id=\"2649:4996\">\n          填充按钮\n        </p>\n      </button>\n    </div>";

;
/* src/data/spec-images.js */
// Content catalog: NATIVE_SPEC_IMAGES
const NATIVE_SPEC_IMAGES = {
  "2649:4806": {
    "name": "Button-按钮",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 2326,
    "src": "./assets/generated/a09119c56b7bc52856fa.png"
  },
  "2757:1979": {
    "name": "Button-按钮",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 2326,
    "src": "./assets/generated/f2a622c1075183cae73e.png"
  },
  "2649:5008": {
    "name": "Menu-导航菜单",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 6469,
    "src": "./assets/generated/295ff21b04c1c1973c46.png"
  },
  "3702:4390": {
    "name": "Menu-导航菜单",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 6469,
    "src": "./assets/generated/e9a9dbdfe5dfc77a7cac.png"
  },
  "3673:4291": {
    "name": "Favorites-收藏夹",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1568,
    "src": "./assets/generated/5c56099a1e4c84833365.png"
  },
  "3673:5717": {
    "name": "Favorites-收藏夹",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1568,
    "src": "./assets/generated/ee254d2c5bf04d5de8fc.png"
  },
  "2651:6756": {
    "name": "Form-表单",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 5190,
    "src": "./assets/generated/730b867384d8b58a7395.png"
  },
  "2757:2827": {
    "name": "Form-表单",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 5190,
    "src": "./assets/generated/b7a31f0f1660a12b31fc.png"
  },
  "2649:5704": {
    "name": "Tabs-选项卡",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 4371,
    "src": "./assets/generated/b07ca769edc1f2b88925.png"
  },
  "2757:3195": {
    "name": "Tabs-选项卡",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 4371,
    "src": "./assets/generated/da3b8a7f1924cfc5ab6e.png"
  },
  "2649:5806": {
    "name": "TopTabs-顶部标签页",
    "kind": "ui",
    "theme": "light",
    "w": 1632,
    "h": 1568,
    "src": "./assets/generated/2d0785b5abe77d8b2189.png"
  },
  "2757:3289": {
    "name": "TopTabs-顶部标签页",
    "kind": "ui",
    "theme": "dark",
    "w": 1632,
    "h": 1568,
    "src": "./assets/generated/31090c63fb5d71aeca99.png"
  },
  "229:1915": {
    "name": "Badge-徽标",
    "kind": "ui",
    "theme": "light",
    "w": 1632,
    "h": 920,
    "src": "./assets/generated/69bb1722357c1da5beff.png"
  },
  "2757:3515": {
    "name": "Badge-徽标",
    "kind": "ui",
    "theme": "dark",
    "w": 1632,
    "h": 920,
    "src": "./assets/generated/9ab7abf349627302cd59.png"
  },
  "2715:11384": {
    "name": "Tag-标签",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 2928,
    "src": "./assets/generated/f2b9b762a2c287fd7676.png"
  },
  "2757:3552": {
    "name": "Tag-标签",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 2928,
    "src": "./assets/generated/9c99a14e38b6cf4eb521.png"
  },
  "2715:11557": {
    "name": "Swiper-轮播框",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 6376,
    "src": "./assets/generated/80d2bc86cb03daca8606.png"
  },
  "2757:3705": {
    "name": "Swiper-轮播框",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 6376,
    "src": "./assets/generated/3a094a11e949ad812e0a.png"
  },
  "2715:11710": {
    "name": "Tooltip-文字提示",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 2317,
    "src": "./assets/generated/e24d04268c1a35c7caa6.png"
  },
  "2757:3858": {
    "name": "Tooltip-文字提示",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 2317,
    "src": "./assets/generated/2860f50c6adde9c5ec0c.png"
  },
  "2651:7118": {
    "name": "Input-输入框",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 2775,
    "src": "./assets/generated/595a7f4c333ad9f4bf40.png"
  },
  "2757:4014": {
    "name": "Input-输入框",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 2775,
    "src": "./assets/generated/f8fef5b13158c91e65de.png"
  },
  "2651:7224": {
    "name": "Radio-单选框",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 2476,
    "src": "./assets/generated/33539316e181f90346a1.png"
  },
  "2757:4120": {
    "name": "Radio-单选框",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 2476,
    "src": "./assets/generated/d20c66432e38959a5a90.png"
  },
  "2651:7428": {
    "name": "Checkbox-多选框",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1046,
    "src": "./assets/generated/9188f595b1744c9f6226.png"
  },
  "2783:4353": {
    "name": "Checkbox-多选框",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1046,
    "src": "./assets/generated/47fe5964f9f16c504462.png"
  },
  "2651:7497": {
    "name": "Select-选择器",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 3476,
    "src": "./assets/generated/657269baaa53463c3b6b.png"
  },
  "2757:4413": {
    "name": "Select-选择器",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 3476,
    "src": "./assets/generated/bf417b95da6c5a51f6f3.png"
  },
  "2651:7715": {
    "name": "Cascader-级联选择器",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 3868,
    "src": "./assets/generated/b82eff94864d2c52a914.png"
  },
  "2757:4631": {
    "name": "Cascader-级联选择器",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 3868,
    "src": "./assets/generated/36cdfcd59cf7b4740976.png"
  },
  "2651:8046": {
    "name": "Tree-树选择",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1268,
    "src": "./assets/generated/acc1e01f77bb15450b27.png"
  },
  "2757:4962": {
    "name": "Tree-树选择",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1268,
    "src": "./assets/generated/05941fe8ecb86a51cfa6.png"
  },
  "2715:11866": {
    "name": "Tree-树结构",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 2086,
    "src": "./assets/generated/4663bd3150738ba0950c.png"
  },
  "2757:5023": {
    "name": "Tree-树结构",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 2086,
    "src": "./assets/generated/f3bb5e1a095bafe45a64.png"
  },
  "2651:8107": {
    "name": "Switch-开关",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1064,
    "src": "./assets/generated/469b99918bc7ca0ce754.png"
  },
  "2757:5240": {
    "name": "Switch-开关",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1064,
    "src": "./assets/generated/31c5de2379047ae8dcd8.png"
  },
  "2651:8123": {
    "name": "Stepper-步进器",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1436,
    "src": "./assets/generated/9d36b81fd3ba123e6a7f.png"
  },
  "2757:5256": {
    "name": "Stepper-步进器",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1436,
    "src": "./assets/generated/46a906f012d6a1e7e27b.png"
  },
  "2651:8195": {
    "name": "Slider-滑动输入条",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1573,
    "src": "./assets/generated/d4d5a3f3c2442fa679ec.png"
  },
  "2757:5328": {
    "name": "Slider-滑动输入条",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1573,
    "src": "./assets/generated/a99c376947f98400123b.png"
  },
  "2651:8297": {
    "name": "Transfer-穿梭框",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 2962,
    "src": "./assets/generated/4ba4a17bf75effb71ece.png"
  },
  "2757:5430": {
    "name": "Transfer-穿梭框",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 2962,
    "src": "./assets/generated/d1027acb3b0a90b6abeb.png"
  },
  "2715:12083": {
    "name": "Upload-上传",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 9209,
    "src": "./assets/generated/9b8a80fa7c484ae485b4.png"
  },
  "2776:12426": {
    "name": "Upload-上传",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 9209,
    "src": "./assets/generated/b4c931ffa6427d7dbd79.png"
  },
  "229:4906": {
    "name": "Message-全局提示",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1391,
    "src": "./assets/generated/9d8b3666f0fa416b0d66.png"
  },
  "2757:6515": {
    "name": "Message-全局提示",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1391,
    "src": "./assets/generated/9130616ac5f0d4691b4a.png"
  },
  "229:4976": {
    "name": "Notification-消息通知",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1986,
    "src": "./assets/generated/cd32363d48da95618aec.png"
  },
  "2757:6585": {
    "name": "Notification-消息通知",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1986,
    "src": "./assets/generated/e89e6780711989f9e031.png"
  },
  "229:5029": {
    "name": "Alert-警告",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1237,
    "src": "./assets/generated/93799fd7d559bb3a8204.png"
  },
  "2757:6638": {
    "name": "Alert-警告",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1237,
    "src": "./assets/generated/2afef03789fb830ed52f.png"
  },
  "2715:12931": {
    "name": "Loading-加载中",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1465,
    "src": "./assets/generated/af1c4ba81e454e701ad4.png"
  },
  "2757:6676": {
    "name": "Loading-加载中",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1465,
    "src": "./assets/generated/2df74f8fec8331dc19ac.png"
  },
  "2715:12962": {
    "name": "Progress-进度条",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1465,
    "src": "./assets/generated/0fb646955ed0bd7630b6.png"
  },
  "3168:4037": {
    "name": "Data Zoom 数据区域缩放组件",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 1669,
    "src": "./assets/generated/de7a7b5a57c8bba0ed66.png"
  },
  "3170:4177": {
    "name": "Data Zoom 数据区域缩放组件",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1669,
    "src": "./assets/generated/aed104496d1475fa937d.png"
  },
  "2757:6707": {
    "name": "Progress-进度条",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 1465,
    "src": "./assets/generated/349c9e01ed7ea88c8f98.png"
  },
  "2651:8534": {
    "name": "DatePicker-日期选择器",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 4474,
    "src": "./assets/generated/2d9fa53b53806c538a79.png"
  },
  "2757:6738": {
    "name": "DatePicker-日期选择器",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 4474,
    "src": "./assets/generated/c94eb65a6bddaf4690d1.png"
  },
  "229:6217": {
    "name": "Popconfirm-气泡卡片",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 4464,
    "src": "./assets/generated/8043cf9b97b5f93020ca.png"
  },
  "2757:7826": {
    "name": "Popconfirm-气泡卡片",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 4464,
    "src": "./assets/generated/e44c986dafd858ec585d.png"
  },
  "2715:12993": {
    "name": "Table-表格",
    "kind": "ui",
    "theme": "light",
    "w": 1440,
    "h": 6405,
    "src": "./assets/generated/952a8c3449a0b524d99a.png"
  },
  "2757:8089": {
    "name": "Table-表格",
    "kind": "ui",
    "theme": "dark",
    "w": 1440,
    "h": 6405,
    "src": "./assets/generated/36ad43d026fe06b1a4ec.png"
  },
  "229:8235": {
    "name": "Popup-弹窗",
    "kind": "ui",
    "theme": "light",
    "w": 1641,
    "h": 3476,
    "src": "./assets/generated/31abc75d83c3c754431a.png"
  },
  "2757:9844": {
    "name": "Popup-弹窗",
    "kind": "ui",
    "theme": "dark",
    "w": 1641,
    "h": 3476,
    "src": "./assets/generated/e07417a7531cdf09c385.png"
  },
  "229:8290": {
    "name": "Drawer-抽屉",
    "kind": "ui",
    "theme": "light",
    "w": 1641,
    "h": 5799,
    "src": "./assets/generated/dd66df8e3c1ef9241b21.png"
  },
  "2757:9899": {
    "name": "Drawer-抽屉",
    "kind": "ui",
    "theme": "dark",
    "w": 1641,
    "h": 5799,
    "src": "./assets/generated/77a41153a156806f6a65.png"
  },
  "5594:4176": {
    "name": "导航",
    "kind": "ux",
    "theme": "source",
    "w": 1440,
    "h": 3207,
    "src": "./assets/generated/f3f832092589ecd14489.png"
  },
  "6624:411": {
    "name": "交互原则",
    "kind": "ux",
    "theme": "source",
    "w": 1920,
    "h": 1080,
    "src": "./assets/generated/94ecfc405c153e226cfa.png"
  },
  "6556:4630": {
    "name": "按钮Button",
    "kind": "ux",
    "theme": "source",
    "w": 1440,
    "h": 2585,
    "src": "./assets/generated/38ed33bfe19ba5ed4dd4.png"
  },
  "6695:5968": {
    "name": "表单",
    "kind": "ux",
    "theme": "source",
    "w": 1440,
    "h": 4911,
    "src": "./assets/generated/9afe27c3a8a1f7b50d95.png"
  },
  "6967:81": {
    "name": "表格（Tables）",
    "kind": "ux",
    "theme": "source",
    "w": 1440,
    "h": 2803,
    "src": "./assets/generated/e9a2f132641a03505bac.png"
  },
  "6986:8127": {
    "name": "详情页（Detail Pages）",
    "kind": "ux",
    "theme": "source",
    "w": 1440,
    "h": 7309,
    "src": "./assets/generated/8e41fc68496c1f4c5992.png"
  },
  "6996:8471": {
    "name": "详情页交互规范",
    "kind": "ux",
    "theme": "source",
    "w": 1440,
    "h": 6088,
    "src": "./assets/generated/ab2ea5b2bbfb8a0d34ee.png"
  },
  "6687:5282": {
    "name": "查询与筛选（Search & Filter）",
    "kind": "ux",
    "theme": "source",
    "w": 1440,
    "h": 1649,
    "src": "./assets/generated/6cbd413f4a07a3ac40d7.png"
  },
  "6526:4164": {
    "name": "布局",
    "kind": "ux",
    "theme": "source",
    "w": 1822,
    "h": 3165,
    "src": "./assets/generated/da9d7df3dccb0ce3fd91.png"
  },
  "5610:6442": {
    "name": "文案",
    "kind": "ux",
    "theme": "source",
    "w": 1440,
    "h": 4690,
    "src": "./assets/generated/a459500802288d39da5e.png"
  },
  "6745:8545": {
    "name": "AI label",
    "kind": "ux",
    "theme": "source",
    "w": 1440,
    "h": 5346,
    "src": "./assets/generated/69bb269af652f59109cb.png"
  },
  "ui-foundation-color": {
    "name": "Color",
    "theme": "source",
    "w": 1214,
    "h": 2400,
    "src": "./assets/generated/d62ffda735b2a4a0b761.png"
  },
  "ui-foundation-color-dev": {
    "name": "Color（开发看）",
    "theme": "source",
    "w": 1235,
    "h": 2400,
    "src": "./assets/generated/df46196a2cb94eecef00.png"
  },
  "ui-foundation-color-source": {
    "name": "色彩来源",
    "theme": "source",
    "w": 1851,
    "h": 2042,
    "src": "./assets/generated/70c03dad9dfa8c173cf1.png"
  },
  "ui-foundation-empty-state": {
    "name": "空状态",
    "theme": "source",
    "w": 2037,
    "h": 1100,
    "src": "./assets/generated/93adcbd79005199763d2.png"
  },
  "ui-foundation-shadow": {
    "name": "shadow",
    "theme": "source",
    "w": 1630,
    "h": 1677,
    "src": "./assets/generated/742ac61f3b5324ae0698.png"
  },
  "ui-foundation-typography": {
    "name": "Typography",
    "theme": "source",
    "w": 1440,
    "h": 927,
    "src": "./assets/generated/c83ebd18414e35aa16b3.png"
  },
  "ui-foundation-icon": {
    "name": "Icon 图标",
    "theme": "source",
    "w": 845,
    "h": 2400,
    "src": "./assets/generated/6c59a922c2e7cec9db79.png"
  },
  "ui-foundation-layout": {
    "name": "Layout",
    "theme": "source",
    "w": 1630,
    "h": 848,
    "src": "./assets/generated/f5ce4ffcd7497a9667ce.png"
  },
  "ui-foundation-chart-palette": {
    "name": "Chart Color Palette 图表色板",
    "theme": "source",
    "w": 555,
    "h": 2400,
    "src": "./assets/generated/acc66ddf9f07d95a9af9.png"
  }
};

;
/* src/data/ui-navigation.js */
// Content catalog: UI_FOUNDATION_PAGES
const UI_FOUNDATION_PAGES = [
  {
    "id": "ui-foundation-color",
    "name": "Color",
    "label": "Color 色彩",
    "group": "通用规范"
  },
  {
    "id": "ui-foundation-empty-state",
    "name": "空状态",
    "label": "空状态",
    "group": "基础规范"
  },
  {
    "id": "ui-foundation-shadow",
    "name": "shadow",
    "label": "shadow 阴影",
    "group": "基础规范"
  },
  {
    "id": "ui-foundation-typography",
    "name": "Typography",
    "label": "Typography 排版",
    "group": "基础规范"
  },
  {
    "id": "ui-foundation-icon",
    "name": "Icon 图标",
    "label": "Icon 图标",
    "group": "基础规范"
  },
  {
    "id": "ui-foundation-layout",
    "name": "Layout",
    "label": "Layout 布局",
    "group": "布局与图表"
  },
  {
    "id": "ui-foundation-chart-palette",
    "name": "Chart Color Palette 图表色板",
    "label": "Chart Color Palette 图表色板",
    "group": "布局与图表"
  }
];

;
/* src/data/ux-navigation.js */
// Content catalog: UX_SPEC_PAGES
const UX_SPEC_PAGES = [
  {
    "id": "6624:411",
    "name": "交互原则"
  },
  {
    "id": "5594:4176",
    "name": "导航"
  },
  {
    "id": "6556:4630",
    "name": "按钮Button"
  },
  {
    "id": "6695:5968",
    "name": "表单"
  },
  {
    "id": "6967:81",
    "name": "表格（Tables）"
  },
  {
    "id": "6986:8127",
    "name": "详情页（Detail Pages）"
  },
  {
    "id": "6996:8471",
    "name": "详情页交互规范"
  },
  {
    "id": "6687:5282",
    "name": "查询与筛选（Search & Filter）"
  },
  {
    "id": "6526:4164",
    "name": "布局"
  },
  {
    "id": "5610:6442",
    "name": "文案"
  },
  {
    "id": "6745:8545",
    "name": "AI label"
  }
];

;
/* src/data/models.js */
const MODEL_CATALOG=[{id:'builtin-machine',previewScene:'factory',group:'lines',name:'张煤机产线模型',filename:'张煤机.glb',src:'./assets/models/%E5%BC%A0%E7%85%A4%E6%9C%BA.glb',size:6*1024*1024,builtin:true},{id:'builtin-twin-template',name:'产线数字孪生网页模板',src:'./tools/twin-template/index.html',filename:'twin-template.html',size:4086588,builtin:true,webTemplate:true},{id:'builtin-ningjiang',previewScene:'factory',group:'lines',name:'宁江项目整体产线模型',filename:'宁江项目整体产线模型.glb',src:'./assets/models/ningjiang-production-line.glb',size:3378280,builtin:true}];

MODEL_CATALOG.push(...[
  {
    "id": "cutting-tool-02-00",
    "name": "01-00 圆柱形铣刀",
    "filename": "02-00 圆柱形铣刀.glb",
    "src": "./assets/models/cutting-tools/02-00/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-00/preview.png",
    "size": 3431656,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-00 圆柱形铣刀\n类型　铣刀\n\n加工用途\n以圆柱外周螺旋刃铣削平面、侧壁和台阶。具体可达面取决于装夹、刃长及工件形状。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-01",
    "name": "01-01 平头立铣刀",
    "filename": "02-01 平头立铣刀.glb",
    "src": "./assets/models/cutting-tools/02-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-01/preview.png",
    "size": 1717932,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-01 平头立铣刀\n类型　铣刀\n\n加工用途\n铣削平底槽、侧壁、平面和方肩，常用于普通型腔及零件轮廓加工。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-02",
    "name": "01-02 圆角牛鼻立铣刀",
    "filename": "02-02 圆角牛鼻立铣刀.glb",
    "src": "./assets/models/cutting-tools/02-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-02/preview.png",
    "size": 1718716,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-02 圆角牛鼻立铣刀\n类型　铣刀\n\n加工用途\n铣削带底角圆弧的型腔、台阶或平面过渡区，降低尖角刀尖的崩刃风险。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-03",
    "name": "01-03 球头立铣刀",
    "filename": "02-03 球头立铣刀.glb",
    "src": "./assets/models/cutting-tools/02-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-03/preview.png",
    "size": 1526476,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-03 球头立铣刀\n类型　铣刀\n\n加工用途\n沿三维曲面走刀精铣模具、叶片和自由曲面，也可加工圆弧槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-04",
    "name": "01-04 锥度球头铣刀",
    "filename": "02-04 锥度球头铣刀.glb",
    "src": "./assets/models/cutting-tools/02-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-04/preview.png",
    "size": 1764944,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-04 锥度球头铣刀\n类型　铣刀\n\n加工用途\n精铣深腔和斜壁附近的三维曲面，锥形刀体在适当条件下兼顾刚性与避让。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-05",
    "name": "01-05 锥度立铣刀",
    "filename": "02-05 锥度立铣刀.glb",
    "src": "./assets/models/cutting-tools/02-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-05/preview.png",
    "size": 1785132,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-05 锥度立铣刀\n类型　铣刀\n\n加工用途\n铣削带指定斜度的侧壁、拔模面或锥形轮廓，常用于模具和锥槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-06",
    "name": "01-06 桶形铣刀",
    "filename": "02-06 桶形铣刀.glb",
    "src": "./assets/models/cutting-tools/02-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-06/preview.png",
    "size": 1755228,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-06 桶形铣刀\n类型　铣刀\n\n加工用途\n以大半径侧刃精铣叶片和陡峭自由曲面，适合五轴加工中增大行距。\n\n查阅资料　EMUGE 圆弧段铣刀\nhttps://info.emuge.com/circle-segment-and-turbine-end-mills-for-machining-complex-parts\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-07",
    "name": "01-07 透镜形圆弧段铣刀",
    "filename": "02-07 透镜形圆弧段铣刀.glb",
    "src": "./assets/models/cutting-tools/02-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-07/preview.png",
    "size": 1572656,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-07 透镜形圆弧段铣刀\n类型　铣刀\n\n加工用途\n用大半径端部精铣缓坡或宽曲面，常用于五轴模具精加工。\n\n查阅资料　EMUGE 圆弧段铣刀\nhttps://info.emuge.com/circle-segment-and-turbine-end-mills-for-machining-complex-parts\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-08",
    "name": "01-08 棒棒糖反扣铣刀",
    "filename": "02-08 棒棒糖反扣铣刀.glb",
    "src": "./assets/models/cutting-tools/02-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-08/preview.png",
    "size": 1437676,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-08 棒棒糖反扣铣刀\n类型　铣刀\n\n加工用途\n从侧面或下方铣削反扣、球形过渡及遮挡区域，也可进行复杂轮廓去毛刺。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-09",
    "name": "01-09 波刃粗铣刀",
    "filename": "02-09 波刃粗铣刀.glb",
    "src": "./assets/models/cutting-tools/02-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-09/preview.png",
    "size": 1856268,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-09 波刃粗铣刀\n类型　铣刀\n\n加工用途\n将宽切屑分割成较短切屑，用于侧壁、槽和型腔的大余量粗铣。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-10",
    "name": "01-10 长颈深腔铣刀",
    "filename": "02-10 长颈深腔铣刀.glb",
    "src": "./assets/models/cutting-tools/02-10/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-10/preview.png",
    "size": 1574496,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-10 长颈深腔铣刀\n类型　铣刀\n\n加工用途\n铣削深腔底部和局部窄轮廓，由细颈避开高侧壁。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-11",
    "name": "01-11 微径立铣刀",
    "filename": "02-11 微径立铣刀.glb",
    "src": "./assets/models/cutting-tools/02-11/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-11/preview.png",
    "size": 1567824,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-11 微径立铣刀\n类型　铣刀\n\n加工用途\n在微小零件上铣出细槽、薄壁轮廓或局部型腔，适合微细加工。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-12",
    "name": "01-12 V形雕刻刀",
    "filename": "02-12 V形雕刻刀.glb",
    "src": "./assets/models/cutting-tools/02-12/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-12/preview.png",
    "size": 1371020,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-12 V形雕刻刀\n类型　铣刀\n\n加工用途\n在金属表面加工 V 形刻线、标识、字样或装饰槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-13",
    "name": "01-13 外圆角铣刀",
    "filename": "02-13 外圆角铣刀.glb",
    "src": "./assets/models/cutting-tools/02-13/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-13/preview.png",
    "size": 1408412,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-13 外圆角铣刀\n类型　铣刀\n\n加工用途\n在工件外缘或台阶边加工指定外圆角，使相邻表面平滑过渡。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-14",
    "name": "01-14 单角倒角铣刀",
    "filename": "02-14 单角倒角铣刀.glb",
    "src": "./assets/models/cutting-tools/02-14/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-14/preview.png",
    "size": 1426412,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-14 单角倒角铣刀\n类型　铣刀\n\n加工用途\n按固定角度铣削周边、孔口或台阶的倒角，也可用于单侧斜面。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-15",
    "name": "01-15 半圆键槽铣刀",
    "filename": "02-15 半圆键槽铣刀.glb",
    "src": "./assets/models/cutting-tools/02-15/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-15/preview.png",
    "size": 179216,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-15 半圆键槽铣刀\n类型　铣刀\n\n加工用途\n在轴外圆或平面铣削半圆键座，用于安装半圆键。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-16",
    "name": "01-16 T形槽铣刀",
    "filename": "02-16 T形槽铣刀.glb",
    "src": "./assets/models/cutting-tools/02-16/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-16/preview.png",
    "size": 148884,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-16 T形槽铣刀\n类型　铣刀\n\n加工用途\n在预先开出的直槽底部向两侧扩铣，形成机床工作台等结构的 T 形槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-17",
    "name": "01-17 锯片铣刀",
    "filename": "02-17 锯片铣刀.glb",
    "src": "./assets/models/cutting-tools/02-17/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-17/preview.png",
    "size": 211476,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-17 锯片铣刀\n类型　铣刀\n\n加工用途\n铣削窄缝、窄槽或从薄截面切断工件，适用于需要小切口的场合。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-18",
    "name": "01-18 错齿三面刃铣刀",
    "filename": "02-18 错齿三面刃铣刀.glb",
    "src": "./assets/models/cutting-tools/02-18/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-18/preview.png",
    "size": 181544,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-18 错齿三面刃铣刀\n类型　铣刀\n\n加工用途\n同时加工槽底和两侧壁，错齿布置适合较深或较宽的槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-19",
    "name": "01-19 内卡簧槽铣刀",
    "filename": "02-19 内卡簧槽铣刀.glb",
    "src": "./assets/models/cutting-tools/02-19/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-19/preview.png",
    "size": 138468,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-19 内卡簧槽铣刀\n类型　铣刀\n\n加工用途\n在预制孔内铣出卡簧安装环槽，适用于内部径向位置受限的零件。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-20",
    "name": "01-20 套式端铣刀",
    "filename": "02-20 套式端铣刀.glb",
    "src": "./assets/models/cutting-tools/02-20/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-20/preview.png",
    "size": 138456,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-20 套式端铣刀\n类型　铣刀\n\n加工用途\n安装于芯轴后铣削较宽平面或台阶，常用于刚性较好的机床和夹具。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-21",
    "name": "01-21 45度可转位面铣刀",
    "filename": "02-21 45度可转位面铣刀.glb",
    "src": "./assets/models/cutting-tools/02-21/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-21/preview.png",
    "size": 539728,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-21 45度可转位面铣刀\n类型　铣刀\n\n加工用途\n粗、精铣大面积平面，常用于铸件、板坯和箱体基准面。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-22",
    "name": "01-22 90度方肩面铣刀",
    "filename": "02-22 90度方肩面铣刀.glb",
    "src": "./assets/models/cutting-tools/02-22/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-22/preview.png",
    "size": 465420,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-22 90度方肩面铣刀\n类型　铣刀\n\n加工用途\n铣削直角台肩，也可同时修整相邻平面和侧壁。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-23",
    "name": "01-23 圆刀片面铣刀",
    "filename": "02-23 圆刀片面铣刀.glb",
    "src": "./assets/models/cutting-tools/02-23/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-23/preview.png",
    "size": 458356,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-23 圆刀片面铣刀\n类型　铣刀\n\n加工用途\n铣削有断续切削的平面及曲面轮廓，用圆形刃分散切削负荷。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-24",
    "name": "01-24 高进给面铣刀",
    "filename": "02-24 高进给面铣刀.glb",
    "src": "./assets/models/cutting-tools/02-24/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-24/preview.png",
    "size": 397892,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-24 高进给面铣刀\n类型　铣刀\n\n加工用途\n采用浅轴向切深与较高每齿进给进行型腔、平面或台阶粗加工。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-25",
    "name": "01-25 单刃飞刀",
    "filename": "02-25 单刃飞刀.glb",
    "src": "./assets/models/cutting-tools/02-25/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-25/preview.png",
    "size": 168624,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-25 单刃飞刀\n类型　铣刀\n\n加工用途\n用单刃扫掠出较宽平面，常用于小批量件及较平整的表面修整。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-26",
    "name": "01-26 燕尾槽铣刀",
    "filename": "02-26 燕尾槽铣刀.glb",
    "src": "./assets/models/cutting-tools/02-26/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-26/preview.png",
    "size": 1445512,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-26 燕尾槽铣刀\n类型　铣刀\n\n加工用途\n在预制直槽的基础上加工斜向槽壁，形成燕尾导轨或燕尾连接槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-27",
    "name": "01-27 双角铣刀",
    "filename": "02-27 双角铣刀.glb",
    "src": "./assets/models/cutting-tools/02-27/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-27/preview.png",
    "size": 1450576,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-27 双角铣刀\n类型　铣刀\n\n加工用途\n同时加工槽的两侧斜面、V 槽或对称角度轮廓。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-28",
    "name": "01-28 凹半圆成形铣刀",
    "filename": "02-28 凹半圆成形铣刀.glb",
    "src": "./assets/models/cutting-tools/02-28/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-28/preview.png",
    "size": 1444208,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-28 凹半圆成形铣刀\n类型　铣刀\n\n加工用途\n以凹形刀刃加工凸半圆轮廓，常见于滚边、圆脊或圆弧过渡。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-29",
    "name": "01-29 凸半圆成形铣刀",
    "filename": "02-29 凸半圆成形铣刀.glb",
    "src": "./assets/models/cutting-tools/02-29/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-29/preview.png",
    "size": 1447736,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-29 凸半圆成形铣刀\n类型　铣刀\n\n加工用途\n以凸形刀刃铣出凹半圆槽，适用于指定半径的圆弧槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-30",
    "name": "01-30 O形密封槽铣刀",
    "filename": "02-30 O形密封槽铣刀.glb",
    "src": "./assets/models/cutting-tools/02-30/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-30/preview.png",
    "size": 1445712,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-30 O形密封槽铣刀\n类型　铣刀\n\n加工用途\n加工与密封圈截面匹配的密封槽，可用于座面或指定位置的内槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-31",
    "name": "01-31 阶梯组合成形铣刀",
    "filename": "02-31 阶梯组合成形铣刀.glb",
    "src": "./assets/models/cutting-tools/02-31/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-31/preview.png",
    "size": 1445216,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-31 阶梯组合成形铣刀\n类型　铣刀\n\n加工用途\n用多级刃口加工相邻台阶、槽底与局部轮廓，减少重复换刀。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-32",
    "name": "01-32 圆柱周铣刀",
    "filename": "02-32 圆柱周铣刀.glb",
    "src": "./assets/models/cutting-tools/02-32/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-32/preview.png",
    "size": 1537364,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-32 圆柱周铣刀\n类型　铣刀\n\n加工用途\n以圆柱外周齿铣削宽平面，典型应用为卧式铣削的平面粗、精加工。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-33",
    "name": "01-33 组合盘形铣刀",
    "filename": "02-33 组合盘形铣刀.glb",
    "src": "./assets/models/cutting-tools/02-33/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-33/preview.png",
    "size": 426828,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-33 组合盘形铣刀\n类型　铣刀\n\n加工用途\n在同一芯轴上组合盘形铣刀，成组加工平行台阶、表面或多条沟槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-34",
    "name": "01-34 长刃错列刀片玉米铣刀",
    "filename": "02-34 长刃错列刀片玉米铣刀.glb",
    "src": "./assets/models/cutting-tools/02-34/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-34/preview.png",
    "size": 1579452,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-34 长刃错列刀片玉米铣刀\n类型　铣刀\n\n加工用途\n用沿轴向错列的刀片铣削高侧壁或深台阶，适合大切深粗加工。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-35",
    "name": "01-35 二刃键槽立铣刀",
    "filename": "02-35 二刃键槽立铣刀.glb",
    "src": "./assets/models/cutting-tools/02-35/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-35/preview.png",
    "size": 1555564,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-35 二刃键槽立铣刀\n类型　铣刀\n\n加工用途\n在轴或平面上铣削平键槽，二刃端部结构适用于可轴向切入的型号。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-36",
    "name": "01-36 反倒角铣刀",
    "filename": "02-36 反倒角铣刀.glb",
    "src": "./assets/models/cutting-tools/02-36/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-36/preview.png",
    "size": 1452840,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-36 反倒角铣刀\n类型　铣刀\n\n加工用途\n从工件背面或孔的远端铣倒角，适合工件翻面不便的位置。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-37",
    "name": "01-37 双向倒角铣刀",
    "filename": "02-37 双向倒角铣刀.glb",
    "src": "./assets/models/cutting-tools/02-37/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-37/preview.png",
    "size": 1456580,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-37 双向倒角铣刀\n类型　铣刀\n\n加工用途\n加工孔口前后、槽边两侧等相对边缘的倒角，具体方式取决于装刀和可达性。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-38",
    "name": "01-38 可调宽三面刃铣刀",
    "filename": "02-38 可调宽三面刃铣刀.glb",
    "src": "./assets/models/cutting-tools/02-38/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-38/preview.png",
    "size": 359600,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-38 可调宽三面刃铣刀\n类型　铣刀\n\n加工用途\n通过调整刀体间距铣削指定宽度的直槽或台肩，兼顾槽底和侧壁。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-39",
    "name": "01-39 带导柱圆角铣刀",
    "filename": "02-39 带导柱圆角铣刀.glb",
    "src": "./assets/models/cutting-tools/02-39/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-39/preview.png",
    "size": 1474896,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-39 带导柱圆角铣刀\n类型　铣刀\n\n加工用途\n由导柱定位，在指定边缘加工外圆角或圆弧过渡，适合需要稳定定位的工件。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-40",
    "name": "01-40 插铣刀",
    "filename": "02-40 插铣刀.glb",
    "src": "./assets/models/cutting-tools/02-40/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-40/preview.png",
    "size": 1574436,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-40 插铣刀\n类型　铣刀\n\n加工用途\n沿刀轴方向分次切入进行粗加工，常用于深腔或侧向刚性较弱的条件。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-02-41",
    "name": "01-41 双刃可转位侧铣刀",
    "filename": "02-41 双刃可转位侧铣刀.glb",
    "src": "./assets/models/cutting-tools/02-41/model.glb",
    "thumbnail": "./assets/models/cutting-tools/02-41/preview.png",
    "size": 210992,
    "builtin": true,
    "category": "01 铣刀",
    "description": "01-41 双刃可转位侧铣刀\n类型　铣刀\n\n加工用途\n通过两侧可转位刀片铣削侧壁、槽或台阶，适用于需要快速换刃的工序。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-01",
    "name": "02-01 右偏外圆车刀",
    "filename": "01-01 右偏外圆车刀.glb",
    "src": "./assets/models/cutting-tools/01-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-01/preview.png",
    "size": 89296,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-01 右偏外圆车刀\n类型　车刀与切槽切断\n\n加工用途\n在车床上按右偏刀的进给方向车削轴类外圆和轴肩，常用于从自由端朝卡盘方向纵车。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-02",
    "name": "02-02 左偏外圆车刀",
    "filename": "01-02 左偏外圆车刀.glb",
    "src": "./assets/models/cutting-tools/01-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-02/preview.png",
    "size": 89280,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-02 左偏外圆车刀\n类型　车刀与切槽切断\n\n加工用途\n在车床上按左偏刀的进给方向车削外圆和另一侧轴肩，适合右偏刀难以接近的位置。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-03",
    "name": "02-03 端面车刀",
    "filename": "01-03 端面车刀.glb",
    "src": "./assets/models/cutting-tools/01-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-03/preview.png",
    "size": 89884,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-03 端面车刀\n类型　车刀与切槽切断\n\n加工用途\n横向进给车平轴端或盘件端面，形成装配或后续加工的轴向基准。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-04",
    "name": "02-04 台阶车刀",
    "filename": "01-04 台阶车刀.glb",
    "src": "./assets/models/cutting-tools/01-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-04/preview.png",
    "size": 89272,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-04 台阶车刀\n类型　车刀与切槽切断\n\n加工用途\n车削相邻外径之间的台阶和轴肩，控制台阶长度及肩面位置。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-05",
    "name": "02-05 圆刀片仿形车刀",
    "filename": "01-05 圆刀片仿形车刀.glb",
    "src": "./assets/models/cutting-tools/01-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-05/preview.png",
    "size": 87612,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-05 圆刀片仿形车刀\n类型　车刀与切槽切断\n\n加工用途\n沿数控轮廓轨迹车削圆弧和过渡曲面，常用于轴肩圆弧及连续外形。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-06",
    "name": "02-06 宽刃轮廓成形车刀",
    "filename": "01-06 宽刃轮廓成形车刀.glb",
    "src": "./assets/models/cutting-tools/01-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-06/preview.png",
    "size": 26260,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-06 宽刃轮廓成形车刀\n类型　车刀与切槽切断\n\n加工用途\n将宽刃固定轮廓切入工件，重复加工圆弧、凹槽等组合截面。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-07",
    "name": "02-07 内孔车刀",
    "filename": "01-07 内孔车刀.glb",
    "src": "./assets/models/cutting-tools/01-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-07/preview.png",
    "size": 113408,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-07 内孔车刀\n类型　车刀与切槽切断\n\n加工用途\n在预制孔内车削孔壁和内部台阶，用于校正内径和表面粗糙度。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-08",
    "name": "02-08 微小孔车刀",
    "filename": "01-08 微小孔车刀.glb",
    "src": "./assets/models/cutting-tools/01-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-08/preview.png",
    "size": 115456,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-08 微小孔车刀\n类型　车刀与切槽切断\n\n加工用途\n伸入小直径预制孔精车内孔或小台阶，常见于小轴套和精密接头。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-09",
    "name": "02-09 超精密硬质刀尖车刀",
    "filename": "01-09 超精密硬质刀尖车刀.glb",
    "src": "./assets/models/cutting-tools/01-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-09/preview.png",
    "size": 35900,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-09 超精密硬质刀尖车刀\n类型　车刀与切槽切断\n\n加工用途\n在匹配的刀尖材料及工件条件下作小余量精车，用于提高尺寸精度和表面质量。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-10",
    "name": "02-10 外圆切槽刀",
    "filename": "01-10 外圆切槽刀.glb",
    "src": "./assets/models/cutting-tools/01-10/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-10/preview.png",
    "size": 23884,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-10 外圆切槽刀\n类型　车刀与切槽切断\n\n加工用途\n从轴外圆径向切入，车出密封槽、环形定位槽或其他外环槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-11",
    "name": "02-11 内孔切槽刀",
    "filename": "01-11 内孔切槽刀.glb",
    "src": "./assets/models/cutting-tools/01-11/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-11/preview.png",
    "size": 35024,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-11 内孔切槽刀\n类型　车刀与切槽切断\n\n加工用途\n在孔壁车环槽，用于内卡簧、密封件安装或内部退刀结构。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-12",
    "name": "02-12 端面切槽刀",
    "filename": "01-12 端面切槽刀.glb",
    "src": "./assets/models/cutting-tools/01-12/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-12/preview.png",
    "size": 26812,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-12 端面切槽刀\n类型　车刀与切槽切断\n\n加工用途\n沿轴线切入工件端面，车出法兰、端盖等零件的端面环槽。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-13",
    "name": "02-13 圆弧槽刀",
    "filename": "01-13 圆弧槽刀.glb",
    "src": "./assets/models/cutting-tools/01-13/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-13/preview.png",
    "size": 29924,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-13 圆弧槽刀\n类型　车刀与切槽切断\n\n加工用途\n车削带圆弧槽底的内外环槽，用于密封或需要圆滑过渡的部位。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-14",
    "name": "02-14 卡簧槽车刀",
    "filename": "01-14 卡簧槽车刀.glb",
    "src": "./assets/models/cutting-tools/01-14/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-14/preview.png",
    "size": 23896,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-14 卡簧槽车刀\n类型　车刀与切槽切断\n\n加工用途\n在轴上或孔内车出与卡簧规格匹配的窄环槽，使卡簧限制零件轴向移动。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-15",
    "name": "02-15 薄片式切断刀",
    "filename": "01-15 薄片式切断刀.glb",
    "src": "./assets/models/cutting-tools/01-15/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-15/preview.png",
    "size": 29712,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-15 薄片式切断刀\n类型　车刀与切槽切断\n\n加工用途\n用窄刃从棒料或管料切下零件，缩小切口宽度及材料损耗。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-16",
    "name": "02-16 圆体成形车刀",
    "filename": "01-16 圆体成形车刀.glb",
    "src": "./assets/models/cutting-tools/01-16/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-16/preview.png",
    "size": 83192,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-16 圆体成形车刀\n类型　车刀与切槽切断\n\n加工用途\n以圆形刀体上的成形刃重复车削固定轮廓，常用于批量生产小型回转件。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-17",
    "name": "02-17 多齿螺纹梳车刀",
    "filename": "01-17 多齿螺纹梳车刀.glb",
    "src": "./assets/models/cutting-tools/01-17/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-17/preview.png",
    "size": 49576,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-17 多齿螺纹梳车刀\n类型　车刀与切槽切断\n\n加工用途\n以多个按牙型排列的切削刃车螺纹，适合与梳齿节距一致的重复加工。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-18",
    "name": "02-18 弯头外圆车刀",
    "filename": "01-18 弯头外圆车刀.glb",
    "src": "./assets/models/cutting-tools/01-18/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-18/preview.png",
    "size": 35776,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-18 弯头外圆车刀\n类型　车刀与切槽切断\n\n加工用途\n利用弯头绕开工件凸肩或夹具干涉，车削外圆、外侧肩面等位置。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-19",
    "name": "02-19 修光刃精车刀",
    "filename": "01-19 修光刃精车刀.glb",
    "src": "./assets/models/cutting-tools/01-19/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-19/preview.png",
    "size": 52320,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-19 修光刃精车刀\n类型　车刀与切槽切断\n\n加工用途\n在精车时用修光刃减小进给残留纹，改善轴、套、盘件的外圆或端面粗糙度。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-20",
    "name": "02-20 反端面车刀",
    "filename": "01-20 反端面车刀.glb",
    "src": "./assets/models/cutting-tools/01-20/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-20/preview.png",
    "size": 49388,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-20 反端面车刀\n类型　车刀与切槽切断\n\n加工用途\n在常规端面车刀难以接近的背侧车削端面，形成背面定位或安装基准。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-21",
    "name": "02-21 窄刃退刀槽车刀",
    "filename": "01-21 窄刃退刀槽车刀.glb",
    "src": "./assets/models/cutting-tools/01-21/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-21/preview.png",
    "size": 49160,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-21 窄刃退刀槽车刀\n类型　车刀与切槽切断\n\n加工用途\n在轴肩或螺纹末端车出窄退刀槽，为相邻精加工工序留出退刀和清根空间。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-22",
    "name": "02-22 V形切槽刀",
    "filename": "01-22 V形切槽刀.glb",
    "src": "./assets/models/cutting-tools/01-22/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-22/preview.png",
    "size": 47948,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-22 V形切槽刀\n类型　车刀与切槽切断\n\n加工用途\n车削 V 形截面的环槽，用于定位槽、导向槽和其他指定角度的槽形。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-01-23",
    "name": "02-23 多台阶成形车刀",
    "filename": "01-23 多台阶成形车刀.glb",
    "src": "./assets/models/cutting-tools/01-23/model.glb",
    "thumbnail": "./assets/models/cutting-tools/01-23/preview.png",
    "size": 54064,
    "builtin": true,
    "category": "02 车刀与切槽切断",
    "description": "02-23 多台阶成形车刀\n类型　车刀与切槽切断\n\n加工用途\n以复合刃口同步成形相邻台阶，适合轮廓固定的小型轴件批量加工。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-01",
    "name": "03-01 定点钻",
    "filename": "03-01 定点钻.glb",
    "src": "./assets/models/cutting-tools/03-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-01/preview.png",
    "size": 1541652,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-01 定点钻\n类型　钻头扩孔及取芯\n\n加工用途\n在正式钻孔前加工定点凹窝，减少后续钻头在光滑或易偏移表面上的游走。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-02",
    "name": "03-02 中心钻",
    "filename": "03-02 中心钻.glb",
    "src": "./assets/models/cutting-tools/03-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-02/preview.png",
    "size": 1574792,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-02 中心钻\n类型　钻头扩孔及取芯\n\n加工用途\n在轴件端面加工顶尖支承用中心孔，供两顶尖装夹和后续车磨使用。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-03",
    "name": "03-03 保护锥中心钻",
    "filename": "03-03 保护锥中心钻.glb",
    "src": "./assets/models/cutting-tools/03-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-03/preview.png",
    "size": 2925700,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-03 保护锥中心钻\n类型　钻头扩孔及取芯\n\n加工用途\n加工带外侧保护锥的中心孔，使工作锥面在搬运和装夹中较少受到磕碰。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-04",
    "name": "03-04 麻花钻",
    "filename": "03-04 麻花钻.glb",
    "src": "./assets/models/cutting-tools/03-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-04/preview.png",
    "size": 1541660,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-04 麻花钻\n类型　钻头扩孔及取芯\n\n加工用途\n从实体金属上钻圆形通孔或盲孔，常用于螺栓孔及铰、镗、攻丝的底孔。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-05",
    "name": "03-05 左旋麻花钻",
    "filename": "03-05 左旋麻花钻.glb",
    "src": "./assets/models/cutting-tools/03-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-05/preview.png",
    "size": 1542588,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-05 左旋麻花钻\n类型　钻头扩孔及取芯\n\n加工用途\n在采用反向旋转的主轴或对应车床工位上钻孔，可配合需要左旋切削的工序。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-06",
    "name": "03-06 直槽钻",
    "filename": "03-06 直槽钻.glb",
    "src": "./assets/models/cutting-tools/03-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-06/preview.png",
    "size": 1541668,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-06 直槽钻\n类型　钻头扩孔及取芯\n\n加工用途\n在匹配的材料和孔深条件下钻孔，直槽结构用于特定排屑或孔口条件。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-07",
    "name": "03-07 微径钻",
    "filename": "03-07 微径钻.glb",
    "src": "./assets/models/cutting-tools/03-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-07/preview.png",
    "size": 1541672,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-07 微径钻\n类型　钻头扩孔及取芯\n\n加工用途\n在精密零件上加工小直径通孔、导孔或底孔，常用于喷嘴及仪表类零件。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-08",
    "name": "03-08 平底钻",
    "filename": "03-08 平底钻.glb",
    "src": "./assets/models/cutting-tools/03-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-08/preview.png",
    "size": 1544520,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-08 平底钻\n类型　钻头扩孔及取芯\n\n加工用途\n钻削平底盲孔，或在斜面、交叉孔等特定入口处进行孔底整形。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-09",
    "name": "03-09 阶梯钻",
    "filename": "03-09 阶梯钻.glb",
    "src": "./assets/models/cutting-tools/03-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-09/preview.png",
    "size": 1541664,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-09 阶梯钻\n类型　钻头扩孔及取芯\n\n加工用途\n在一次进刀中形成两个或多个同轴直径，常用于紧固件孔和台阶孔。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-10",
    "name": "03-10 薄板塔形阶梯钻",
    "filename": "03-10 薄板塔形阶梯钻.glb",
    "src": "./assets/models/cutting-tools/03-10/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-10/preview.png",
    "size": 1631352,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-10 薄板塔形阶梯钻\n类型　钻头扩孔及取芯\n\n加工用途\n在薄板上逐级扩出不同直径的圆孔，也可用于修整孔缘。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-11",
    "name": "03-11 三刃扩孔钻",
    "filename": "03-11 三刃扩孔钻.glb",
    "src": "./assets/models/cutting-tools/03-11/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-11/preview.png",
    "size": 1646824,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-11 三刃扩孔钻\n类型　钻头扩孔及取芯\n\n加工用途\n扩大已有圆孔并给后续精加工留均匀余量，适用于钻后扩孔。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-12",
    "name": "03-12 钻铰导向复合钻",
    "filename": "03-12 钻铰导向复合钻.glb",
    "src": "./assets/models/cutting-tools/03-12/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-12/preview.png",
    "size": 1541688,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-12 钻铰导向复合钻\n类型　钻头扩孔及取芯\n\n加工用途\n由前段钻削引导、后段加工孔壁，减少分开钻孔和校整时的换刀。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-13",
    "name": "03-13 可换扁钻片钻",
    "filename": "03-13 可换扁钻片钻.glb",
    "src": "./assets/models/cutting-tools/03-13/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-13/preview.png",
    "size": 1380480,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-13 可换扁钻片钻\n类型　钻头扩孔及取芯\n\n加工用途\n在钻床或加工中心上钻中、大直径孔，通过更换扁钻片恢复刃口或更换规格。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-14",
    "name": "03-14 可换钻尖钻",
    "filename": "03-14 可换钻尖钻.glb",
    "src": "./assets/models/cutting-tools/03-14/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-14/preview.png",
    "size": 2881040,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-14 可换钻尖钻\n类型　钻头扩孔及取芯\n\n加工用途\n用可换钻尖加工批量孔，钻尖磨损后可保留钻体。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-15",
    "name": "03-15 U钻",
    "filename": "03-15 U钻.glb",
    "src": "./assets/models/cutting-tools/03-15/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-15/preview.png",
    "size": 1554748,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-15 U钻\n类型　钻头扩孔及取芯\n\n加工用途\n通过中心和周边可转位刀片钻孔，常用于数控车床和加工中心的批量成孔。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-16",
    "name": "03-16 单刃枪钻",
    "filename": "03-16 单刃枪钻.glb",
    "src": "./assets/models/cutting-tools/03-16/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-16/preview.png",
    "size": 2839420,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-16 单刃枪钻\n类型　钻头扩孔及取芯\n\n加工用途\n加工深径比较大的直孔，以单刃、内部供液和外槽排屑获得较稳定的孔形。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-17",
    "name": "03-17 双刃深孔钻",
    "filename": "03-17 双刃深孔钻.glb",
    "src": "./assets/models/cutting-tools/03-17/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-17/preview.png",
    "size": 2480040,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-17 双刃深孔钻\n类型　钻头扩孔及取芯\n\n加工用途\n在匹配的设备和供液条件下钻加工深孔，双刃用于特定孔径与生产效率要求。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-18",
    "name": "03-18 BTA深孔钻头",
    "filename": "03-18 BTA深孔钻头.glb",
    "src": "./assets/models/cutting-tools/03-18/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-18/preview.png",
    "size": 2154692,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-18 BTA深孔钻头\n类型　钻头扩孔及取芯\n\n加工用途\n在专用深孔机床上加工较深孔，配合单管内排屑系统用于长轴和厚截面工件。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-19",
    "name": "03-19 喷吸式深孔钻头",
    "filename": "03-19 喷吸式深孔钻头.glb",
    "src": "./assets/models/cutting-tools/03-19/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-19/preview.png",
    "size": 2164520,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-19 喷吸式深孔钻头\n类型　钻头扩孔及取芯\n\n加工用途\n配合双管喷吸式内排屑系统钻深孔，可应用于具备相应供液条件的机床。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-20",
    "name": "03-20 空心磁座钻",
    "filename": "03-20 空心磁座钻.glb",
    "src": "./assets/models/cutting-tools/03-20/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-20/preview.png",
    "size": 148096,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-20 空心磁座钻\n类型　钻头扩孔及取芯\n\n加工用途\n在钢板或结构钢上环切通孔，常与磁座钻配合，并保留可排出的圆形芯料。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-21",
    "name": "03-21 金属孔锯",
    "filename": "03-21 金属孔锯.glb",
    "src": "./assets/models/cutting-tools/03-21/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-21/preview.png",
    "size": 1672172,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-21 金属孔锯\n类型　钻头扩孔及取芯\n\n加工用途\n在薄板或管壁上以环形锯齿切出较大圆孔，常用中心导钻定位。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-22",
    "name": "03-22 深孔套料钻",
    "filename": "03-22 深孔套料钻.glb",
    "src": "./assets/models/cutting-tools/03-22/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-22/preview.png",
    "size": 141840,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-22 深孔套料钻\n类型　钻头扩孔及取芯\n\n加工用途\n在厚长工件中以环形切削加工大直径深孔，取出中间芯料以减少切除量。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-23",
    "name": "03-23 点焊钻",
    "filename": "03-23 点焊钻.glb",
    "src": "./assets/models/cutting-tools/03-23/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-23/preview.png",
    "size": 177532,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-23 点焊钻\n类型　钻头扩孔及取芯\n\n加工用途\n环切或钻除薄板搭接处的点焊焊核，用于分离连接板件。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-24",
    "name": "03-24 钻孔倒角复合刀",
    "filename": "03-24 钻孔倒角复合刀.glb",
    "src": "./assets/models/cutting-tools/03-24/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-24/preview.png",
    "size": 2898604,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-24 钻孔倒角复合刀\n类型　钻头扩孔及取芯\n\n加工用途\n一次进给完成钻孔和孔口倒角，常用于紧固件孔及批量装配孔。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-25",
    "name": "03-25 加长麻花钻",
    "filename": "03-25 加长麻花钻.glb",
    "src": "./assets/models/cutting-tools/03-25/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-25/preview.png",
    "size": 2257112,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-25 加长麻花钻\n类型　钻头扩孔及取芯\n\n加工用途\n钻削普通钻头因长度或可达性不足而难以完成的孔，适用于深位或遮挡处。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-26",
    "name": "03-26 圆弧型中心钻",
    "filename": "03-26 圆弧型中心钻.glb",
    "src": "./assets/models/cutting-tools/03-26/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-26/preview.png",
    "size": 2892600,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-26 圆弧型中心钻\n类型　钻头扩孔及取芯\n\n加工用途\n加工带圆弧过渡的顶尖中心孔，常用于需要特定支承接触形式的回转件。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-27",
    "name": "03-27 莫氏锥柄麻花钻",
    "filename": "03-27 莫氏锥柄麻花钻.glb",
    "src": "./assets/models/cutting-tools/03-27/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-27/preview.png",
    "size": 1643160,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-27 莫氏锥柄麻花钻\n类型　钻头扩孔及取芯\n\n加工用途\n以莫氏锥柄安装在钻床或尾座上，钻削与机床锥孔接口配套的圆孔。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-03-28",
    "name": "03-28 三径组合阶梯钻",
    "filename": "03-28 三径组合阶梯钻.glb",
    "src": "./assets/models/cutting-tools/03-28/model.glb",
    "thumbnail": "./assets/models/cutting-tools/03-28/preview.png",
    "size": 1574640,
    "builtin": true,
    "category": "03 钻头扩孔及取芯",
    "description": "03-28 三径组合阶梯钻\n类型　钻头扩孔及取芯\n\n加工用途\n在同一刀具行程中加工三段同轴直径，可用于不同座面和过孔组合。\n\n查阅资料　botek 深孔钻削\nhttps://www.botek.de/en/deep-hole-drilling/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-04-01",
    "name": "04-01 三刃锥面锪刀",
    "filename": "04-01 三刃锥面锪刀.glb",
    "src": "./assets/models/cutting-tools/04-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/04-01/preview.png",
    "size": 1407256,
    "builtin": true,
    "category": "04 锪孔与沉孔刀具",
    "description": "04-01 三刃锥面锪刀\n类型　锪孔与沉孔刀具\n\n加工用途\n在圆孔入口加工锥形沉头座或去除孔口锐边，常用于沉头紧固件。\n\n查阅资料　HEULE 孔口及反锪工具\nhttps://www.heule.com/en/tools/counterboring\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-04-02",
    "name": "04-02 导柱锥面锪刀",
    "filename": "04-02 导柱锥面锪刀.glb",
    "src": "./assets/models/cutting-tools/04-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/04-02/preview.png",
    "size": 1430460,
    "builtin": true,
    "category": "04 锪孔与沉孔刀具",
    "description": "04-02 导柱锥面锪刀\n类型　锪孔与沉孔刀具\n\n加工用途\n通过导柱保持与原孔同轴，在孔口加工均匀的锥形沉头座。\n\n查阅资料　HEULE 孔口及反锪工具\nhttps://www.heule.com/en/tools/counterboring\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-04-03",
    "name": "04-03 单刃锥形去毛刺刀",
    "filename": "04-03 单刃锥形去毛刺刀.glb",
    "src": "./assets/models/cutting-tools/04-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/04-03/preview.png",
    "size": 1407284,
    "builtin": true,
    "category": "04 锪孔与沉孔刀具",
    "description": "04-03 单刃锥形去毛刺刀\n类型　锪孔与沉孔刀具\n\n加工用途\n在孔口刮除钻削毛刺并形成小锥面，也可进行轻度倒角。\n\n查阅资料　HEULE 孔口及反锪工具\nhttps://www.heule.com/en/tools/counterboring\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-04-04",
    "name": "04-04 圆柱沉孔刀",
    "filename": "04-04 圆柱沉孔刀.glb",
    "src": "./assets/models/cutting-tools/04-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/04-04/preview.png",
    "size": 1613104,
    "builtin": true,
    "category": "04 锪孔与沉孔刀具",
    "description": "04-04 圆柱沉孔刀\n类型　锪孔与沉孔刀具\n\n加工用途\n在已有孔上扩大一段同轴圆柱孔，形成螺钉头、垫圈或其他结构用平底座。\n\n查阅资料　HEULE 孔口及反锪工具\nhttps://www.heule.com/en/tools/counterboring\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-04-05",
    "name": "04-05 孔口锪平刀",
    "filename": "04-05 孔口锪平刀.glb",
    "src": "./assets/models/cutting-tools/04-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/04-05/preview.png",
    "size": 1613144,
    "builtin": true,
    "category": "04 锪孔与沉孔刀具",
    "description": "04-05 孔口锪平刀\n类型　锪孔与沉孔刀具\n\n加工用途\n切平原孔周围的局部支承面，供螺栓头、垫圈或螺母可靠贴合。\n\n查阅资料　HEULE 孔口及反锪工具\nhttps://www.heule.com/en/tools/counterboring\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-04-06",
    "name": "04-06 接头口成形刀",
    "filename": "04-06 接头口成形刀.glb",
    "src": "./assets/models/cutting-tools/04-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/04-06/preview.png",
    "size": 1613132,
    "builtin": true,
    "category": "04 锪孔与沉孔刀具",
    "description": "04-06 接头口成形刀\n类型　锪孔与沉孔刀具\n\n加工用途\n加工液压或气动接头口所需的端面、倒角及密封座组合轮廓。\n\n查阅资料　HEULE 孔口及反锪工具\nhttps://www.heule.com/en/tools/counterboring\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-04-07",
    "name": "04-07 伸缩刃反锪刀",
    "filename": "04-07 伸缩刃反锪刀.glb",
    "src": "./assets/models/cutting-tools/04-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/04-07/preview.png",
    "size": 173312,
    "builtin": true,
    "category": "04 锪孔与沉孔刀具",
    "description": "04-07 伸缩刃反锪刀\n类型　锪孔与沉孔刀具\n\n加工用途\n从已有孔穿入后展开刀刃，在孔背面锪出台阶或局部支承平面。\n\n查阅资料　HEULE 孔口及反锪工具\nhttps://www.heule.com/en/tools/counterboring\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-04-08",
    "name": "04-08 正反两用锪刀",
    "filename": "04-08 正反两用锪刀.glb",
    "src": "./assets/models/cutting-tools/04-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/04-08/preview.png",
    "size": 220328,
    "builtin": true,
    "category": "04 锪孔与沉孔刀具",
    "description": "04-08 正反两用锪刀\n类型　锪孔与沉孔刀具\n\n加工用途\n加工通孔两端的沉孔或锪平面，适合工件翻面受限的孔位。\n\n查阅资料　HEULE 孔口及反锪工具\nhttps://www.heule.com/en/tools/counterboring\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-04-09",
    "name": "04-09 阀座多角度成形刀",
    "filename": "04-09 阀座多角度成形刀.glb",
    "src": "./assets/models/cutting-tools/04-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/04-09/preview.png",
    "size": 1464936,
    "builtin": true,
    "category": "04 锪孔与沉孔刀具",
    "description": "04-09 阀座多角度成形刀\n类型　锪孔与沉孔刀具\n\n加工用途\n依导向加工阀座的主密封角及相邻修正角，形成指定宽度的密封接触带。\n\n查阅资料　HEULE 孔口及反锪工具\nhttps://www.heule.com/en/tools/counterboring\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-05-01",
    "name": "05-01 手用圆柱铰刀",
    "filename": "05-01 手用圆柱铰刀.glb",
    "src": "./assets/models/cutting-tools/05-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/05-01/preview.png",
    "size": 1430568,
    "builtin": true,
    "category": "05 铰刀",
    "description": "05-01 手用圆柱铰刀\n类型　铰刀\n\n加工用途\n用手工操作精修已有圆孔，使配合孔达到目标尺寸和较好的表面质量。\n\n查阅资料　山特维克可乐满 刀具与加工应用\nhttps://www.sandvik.coromant.com/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-05-02",
    "name": "05-02 直槽机用铰刀",
    "filename": "05-02 直槽机用铰刀.glb",
    "src": "./assets/models/cutting-tools/05-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/05-02/preview.png",
    "size": 1433344,
    "builtin": true,
    "category": "05 铰刀",
    "description": "05-02 直槽机用铰刀\n类型　铰刀\n\n加工用途\n在机床上对预制孔进行小余量精加工，常用于销孔、衬套孔和装配配合孔。\n\n查阅资料　山特维克可乐满 刀具与加工应用\nhttps://www.sandvik.coromant.com/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-05-03",
    "name": "05-03 螺旋槽铰刀",
    "filename": "05-03 螺旋槽铰刀.glb",
    "src": "./assets/models/cutting-tools/05-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/05-03/preview.png",
    "size": 1433336,
    "builtin": true,
    "category": "05 铰刀",
    "description": "05-03 螺旋槽铰刀\n类型　铰刀\n\n加工用途\n精铰圆孔，螺旋槽按旋向和孔型提供有利的排屑条件。\n\n查阅资料　山特维克可乐满 刀具与加工应用\nhttps://www.sandvik.coromant.com/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-05-04",
    "name": "05-04 锥销孔铰刀",
    "filename": "05-04 锥销孔铰刀.glb",
    "src": "./assets/models/cutting-tools/05-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/05-04/preview.png",
    "size": 1433336,
    "builtin": true,
    "category": "05 铰刀",
    "description": "05-04 锥销孔铰刀\n类型　铰刀\n\n加工用途\n将预制孔精修成与锥销相配的锥孔，用于定位和防转连接。\n\n查阅资料　山特维克可乐满 刀具与加工应用\nhttps://www.sandvik.coromant.com/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-05-05",
    "name": "05-05 阶梯铰刀",
    "filename": "05-05 阶梯铰刀.glb",
    "src": "./assets/models/cutting-tools/05-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/05-05/preview.png",
    "size": 1433328,
    "builtin": true,
    "category": "05 铰刀",
    "description": "05-05 阶梯铰刀\n类型　铰刀\n\n加工用途\n在一次进刀中精修同轴的多段直径，适用于带台阶的配合孔。\n\n查阅资料　山特维克可乐满 刀具与加工应用\nhttps://www.sandvik.coromant.com/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-05-06",
    "name": "05-06 可胀铰刀",
    "filename": "05-06 可胀铰刀.glb",
    "src": "./assets/models/cutting-tools/05-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/05-06/preview.png",
    "size": 1474828,
    "builtin": true,
    "category": "05 铰刀",
    "description": "05-06 可胀铰刀\n类型　铰刀\n\n加工用途\n用可调尺寸的铰削段精修孔径，在加工允许时补偿磨损或做小范围调节。\n\n查阅资料　山特维克可乐满 刀具与加工应用\nhttps://www.sandvik.coromant.com/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-05-07",
    "name": "05-07 单刃导条铰刀",
    "filename": "05-07 单刃导条铰刀.glb",
    "src": "./assets/models/cutting-tools/05-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/05-07/preview.png",
    "size": 1392008,
    "builtin": true,
    "category": "05 铰刀",
    "description": "05-07 单刃导条铰刀\n类型　铰刀\n\n加工用途\n借导条支承精修孔径和表面，常用于对圆度和尺寸一致性有要求的孔。\n\n查阅资料　山特维克可乐满 刀具与加工应用\nhttps://www.sandvik.coromant.com/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-05-08",
    "name": "05-08 金刚石刃铰刀",
    "filename": "05-08 金刚石刃铰刀.glb",
    "src": "./assets/models/cutting-tools/05-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/05-08/preview.png",
    "size": 74136,
    "builtin": true,
    "category": "05 铰刀",
    "description": "05-08 金刚石刃铰刀\n类型　铰刀\n\n加工用途\n用金刚石刃精铰适配的有色金属或高磨蚀性材料的配合孔。\n\n查阅资料　山特维克可乐满 刀具与加工应用\nhttps://www.sandvik.coromant.com/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-05-09",
    "name": "05-09 微孔精铰刀",
    "filename": "05-09 微孔精铰刀.glb",
    "src": "./assets/models/cutting-tools/05-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/05-09/preview.png",
    "size": 1433344,
    "builtin": true,
    "category": "05 铰刀",
    "description": "05-09 微孔精铰刀\n类型　铰刀\n\n加工用途\n去除小直径预制孔的少量余量，获得较好的孔径精度和内表面。\n\n查阅资料　山特维克可乐满 刀具与加工应用\nhttps://www.sandvik.coromant.com/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-05-10",
    "name": "05-10 莫氏锥孔铰刀",
    "filename": "05-10 莫氏锥孔铰刀.glb",
    "src": "./assets/models/cutting-tools/05-10/model.glb",
    "thumbnail": "./assets/models/cutting-tools/05-10/preview.png",
    "size": 1716116,
    "builtin": true,
    "category": "05 铰刀",
    "description": "05-10 莫氏锥孔铰刀\n类型　铰刀\n\n加工用途\n精修莫氏锥孔，使其与规定规格的莫氏锥柄形成正确接触。\n\n查阅资料　山特维克可乐满 刀具与加工应用\nhttps://www.sandvik.coromant.com/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-06-01",
    "name": "06-01 双刃粗镗刀",
    "filename": "06-01 双刃粗镗刀.glb",
    "src": "./assets/models/cutting-tools/06-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/06-01/preview.png",
    "size": 230368,
    "builtin": true,
    "category": "06 镗刀与孔内刮削",
    "description": "06-01 双刃粗镗刀\n类型　镗刀与孔内刮削\n\n加工用途\n扩大预制孔并快速去掉较大余量，为后续精镗或铰削准备较均匀的孔壁。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-06-02",
    "name": "06-02 微调单刃精镗头",
    "filename": "06-02 微调单刃精镗头.glb",
    "src": "./assets/models/cutting-tools/06-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/06-02/preview.png",
    "size": 391984,
    "builtin": true,
    "category": "06 镗刀与孔内刮削",
    "description": "06-02 微调单刃精镗头\n类型　镗刀与孔内刮削\n\n加工用途\n通过可微调的单刃精镗头精修孔径，用于尺寸公差较紧的配合孔。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-06-03",
    "name": "06-03 大直径桥式镗刀",
    "filename": "06-03 大直径桥式镗刀.glb",
    "src": "./assets/models/cutting-tools/06-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/06-03/preview.png",
    "size": 241392,
    "builtin": true,
    "category": "06 镗刀与孔内刮削",
    "description": "06-03 大直径桥式镗刀\n类型　镗刀与孔内刮削\n\n加工用途\n利用桥式刀体跨越大直径圆孔，镗削大型箱体、法兰或壳体的孔壁。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-06-04",
    "name": "06-04 阶梯镗刀",
    "filename": "06-04 阶梯镗刀.glb",
    "src": "./assets/models/cutting-tools/06-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/06-04/preview.png",
    "size": 242868,
    "builtin": true,
    "category": "06 镗刀与孔内刮削",
    "description": "06-04 阶梯镗刀\n类型　镗刀与孔内刮削\n\n加工用途\n在同一基准下加工同轴的多段孔或孔内台肩，减少装夹转换。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-06-05",
    "name": "06-05 反镗刀",
    "filename": "06-05 反镗刀.glb",
    "src": "./assets/models/cutting-tools/06-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/06-05/preview.png",
    "size": 145536,
    "builtin": true,
    "category": "06 镗刀与孔内刮削",
    "description": "06-05 反镗刀\n类型　镗刀与孔内刮削\n\n加工用途\n从孔的可达一侧伸入，加工孔远端的内径或背向台肩。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-06-06",
    "name": "06-06 长悬伸减振镗刀",
    "filename": "06-06 长悬伸减振镗刀.glb",
    "src": "./assets/models/cutting-tools/06-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/06-06/preview.png",
    "size": 157620,
    "builtin": true,
    "category": "06 镗刀与孔内刮削",
    "description": "06-06 长悬伸减振镗刀\n类型　镗刀与孔内刮削\n\n加工用途\n在刀具悬伸较长的条件下镗削深位孔壁，通过减振结构降低振纹。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-06-07",
    "name": "06-07 缸筒刮削滚压复合刀",
    "filename": "06-07 缸筒刮削滚压复合刀.glb",
    "src": "./assets/models/cutting-tools/06-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/06-07/preview.png",
    "size": 331384,
    "builtin": true,
    "category": "06 镗刀与孔内刮削",
    "description": "06-07 缸筒刮削滚压复合刀\n类型　镗刀与孔内刮削\n\n加工用途\n先刮削缸筒内壁至目标尺寸，再滚压整平表层，常用于液压缸筒。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-06-08",
    "name": "06-08 同轴多孔镗杆",
    "filename": "06-08 同轴多孔镗杆.glb",
    "src": "./assets/models/cutting-tools/06-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/06-08/preview.png",
    "size": 275588,
    "builtin": true,
    "category": "06 镗刀与孔内刮削",
    "description": "06-08 同轴多孔镗杆\n类型　镗刀与孔内刮削\n\n加工用途\n在同一条刀杆轴线上依次或同时镗削多个支承孔，用于控制轴线一致性。\n\n查阅资料　山特维克可乐满 金属切削技术\nhttps://videos.sandvik.coromant.com/metal-cutting-technology-e-learning\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-01",
    "name": "07-01 圆孔拉刀",
    "filename": "07-01 圆孔拉刀.glb",
    "src": "./assets/models/cutting-tools/07-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-01/preview.png",
    "size": 518428,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-01 圆孔拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n依次去除预制圆孔的余量并校准孔径，适用于批量通孔精整。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-02",
    "name": "07-02 方孔拉刀",
    "filename": "07-02 方孔拉刀.glb",
    "src": "./assets/models/cutting-tools/07-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-02/preview.png",
    "size": 2026072,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-02 方孔拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n从预制孔逐齿拉出方形内轮廓，常用于方轴连接和传动套。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-03",
    "name": "07-03 六角孔拉刀",
    "filename": "07-03 六角孔拉刀.glb",
    "src": "./assets/models/cutting-tools/07-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-03/preview.png",
    "size": 2051816,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-03 六角孔拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n从预制孔拉出六角内轮廓，用于内六角驱动或六角配合孔。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-04",
    "name": "07-04 矩形花键拉刀",
    "filename": "07-04 矩形花键拉刀.glb",
    "src": "./assets/models/cutting-tools/07-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-04/preview.png",
    "size": 2086960,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-04 矩形花键拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n拉削具有平行齿侧的矩形内花键，用于传递扭矩的轴套连接。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-05",
    "name": "07-05 渐开线花键拉刀",
    "filename": "07-05 渐开线花键拉刀.glb",
    "src": "./assets/models/cutting-tools/07-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-05/preview.png",
    "size": 2132996,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-05 渐开线花键拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n在轮毂、套筒等工件内拉削渐开线内花键，用于与外花键轴配合。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-06",
    "name": "07-06 螺旋花键拉刀",
    "filename": "07-06 螺旋花键拉刀.glb",
    "src": "./assets/models/cutting-tools/07-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-06/preview.png",
    "size": 2096176,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-06 螺旋花键拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n配合拉削与相对旋转加工螺旋内花键或指定螺旋齿形。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-07",
    "name": "07-07 内键槽拉刀",
    "filename": "07-07 内键槽拉刀.glb",
    "src": "./assets/models/cutting-tools/07-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-07/preview.png",
    "size": 55740,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-07 内键槽拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n在轴套或齿轮内孔拉削直键槽，供平键定位和传扭。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-08",
    "name": "07-08 平面外拉刀",
    "filename": "07-08 平面外拉刀.glb",
    "src": "./assets/models/cutting-tools/07-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-08/preview.png",
    "size": 55732,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-08 平面外拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n逐齿拉削外部平面或台阶，用于批量加工零件的固定表面轮廓。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-09",
    "name": "07-09 外轮廓成形拉刀",
    "filename": "07-09 外轮廓成形拉刀.glb",
    "src": "./assets/models/cutting-tools/07-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-09/preview.png",
    "size": 91536,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-09 外轮廓成形拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n逐齿复现指定外部轮廓，批量加工弧面、定位面和复合截面。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-10",
    "name": "07-10 筒式外拉刀",
    "filename": "07-10 筒式外拉刀.glb",
    "src": "./assets/models/cutting-tools/07-10/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-10/preview.png",
    "size": 134684,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-10 筒式外拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n使工件穿过带内侧刀齿的筒形刀体，加工外花键、外齿或多边形外轮廓。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-11",
    "name": "07-11 旋转内六角拉刀",
    "filename": "07-11 旋转内六角拉刀.glb",
    "src": "./assets/models/cutting-tools/07-11/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-11/preview.png",
    "size": 54512,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-11 旋转内六角拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n在车床或加工中心上将预制孔旋转摆动切削成内六角。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-12",
    "name": "07-12 旋转内方拉刀",
    "filename": "07-12 旋转内方拉刀.glb",
    "src": "./assets/models/cutting-tools/07-12/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-12/preview.png",
    "size": 47600,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-12 旋转内方拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n在车床或加工中心上将预制孔旋转摆动切削成内方形轮廓。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-13",
    "name": "07-13 平面刨刀",
    "filename": "07-13 平面刨刀.glb",
    "src": "./assets/models/cutting-tools/07-13/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-13/preview.png",
    "size": 20460,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-13 平面刨刀\n类型　拉刀刨刀及插刀\n\n加工用途\n在刨床上以往复相对运动加工平面及相邻台阶，常用于大件或长导轨。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-14",
    "name": "07-14 内键槽插刀",
    "filename": "07-14 内键槽插刀.glb",
    "src": "./assets/models/cutting-tools/07-14/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-14/preview.png",
    "size": 20520,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-14 内键槽插刀\n类型　拉刀刨刀及插刀\n\n加工用途\n用往复插削加工孔内键槽，适合轮毂或套筒内侧的直槽。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-15",
    "name": "07-15 推式方孔拉刀",
    "filename": "07-15 推式方孔拉刀.glb",
    "src": "./assets/models/cutting-tools/07-15/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-15/preview.png",
    "size": 1410316,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-15 推式方孔拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n用压力设备将短行程推刀压过预制孔，形成小型方孔。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-16",
    "name": "07-16 燕尾榫槽拉刀",
    "filename": "07-16 燕尾榫槽拉刀.glb",
    "src": "./assets/models/cutting-tools/07-16/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-16/preview.png",
    "size": 234656,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-16 燕尾榫槽拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n拉削具有燕尾截面的连接槽，用于定位或机械榫接。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-07-17",
    "name": "07-17 枞树形榫槽拉刀",
    "filename": "07-17 枞树形榫槽拉刀.glb",
    "src": "./assets/models/cutting-tools/07-17/model.glb",
    "thumbnail": "./assets/models/cutting-tools/07-17/preview.png",
    "size": 481320,
    "builtin": true,
    "category": "07 拉刀刨刀及插刀",
    "description": "07-17 枞树形榫槽拉刀\n类型　拉刀刨刀及插刀\n\n加工用途\n拉削多级圆弧与斜面组成的枞树形榫槽，典型应用为叶轮或转盘的叶片座。\n\n查阅资料　Nidec 拉刀\nhttps://www.nidec.com/en/nidec-machinetool/corporate/network/factory/nidec-machinetool-india-fa/products/broach/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-01",
    "name": "08-01 直槽手用切削丝锥",
    "filename": "08-01 直槽手用切削丝锥.glb",
    "src": "./assets/models/cutting-tools/08-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-01/preview.png",
    "size": 3380428,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-01 直槽手用切削丝锥\n类型　螺纹刀具\n\n加工用途\n用扳手在预制底孔内切削内螺纹，适用于单件、维修或低批量工序。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-02",
    "name": "08-02 直槽机用切削丝锥",
    "filename": "08-02 直槽机用切削丝锥.glb",
    "src": "./assets/models/cutting-tools/08-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-02/preview.png",
    "size": 3420772,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-02 直槽机用切削丝锥\n类型　螺纹刀具\n\n加工用途\n在机床上切削内螺纹，直槽刀型适用于与其配套的材料和孔型。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-03",
    "name": "08-03 螺旋槽丝锥",
    "filename": "08-03 螺旋槽丝锥.glb",
    "src": "./assets/models/cutting-tools/08-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-03/preview.png",
    "size": 3381660,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-03 螺旋槽丝锥\n类型　螺纹刀具\n\n加工用途\n在预制孔中攻内螺纹，螺旋槽将切屑向孔口方向引出，常用于盲孔。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-04",
    "name": "08-04 螺尖丝锥",
    "filename": "08-04 螺尖丝锥.glb",
    "src": "./assets/models/cutting-tools/08-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-04/preview.png",
    "size": 3425156,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-04 螺尖丝锥\n类型　螺纹刀具\n\n加工用途\n切削通孔内螺纹时将切屑推向前方，从孔出口排出。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-05",
    "name": "08-05 长柄螺母丝锥",
    "filename": "08-05 长柄螺母丝锥.glb",
    "src": "./assets/models/cutting-tools/08-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-05/preview.png",
    "size": 4551708,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-05 长柄螺母丝锥\n类型　螺纹刀具\n\n加工用途\n在批量螺母攻丝工序中切削内螺纹，长柄便于通过或容纳已加工件。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-06",
    "name": "08-06 锥管螺纹丝锥",
    "filename": "08-06 锥管螺纹丝锥.glb",
    "src": "./assets/models/cutting-tools/08-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-06/preview.png",
    "size": 3074668,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-06 锥管螺纹丝锥\n类型　螺纹刀具\n\n加工用途\n在预制锥形或规定底孔上切制对应制式的内锥管螺纹。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-07",
    "name": "08-07 圆板牙",
    "filename": "08-07 圆板牙.glb",
    "src": "./assets/models/cutting-tools/08-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-07/preview.png",
    "size": 1659848,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-07 圆板牙\n类型　螺纹刀具\n\n加工用途\n在圆杆、螺栓坯或管端切制匹配规格的外螺纹，常用于手工套扣。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-08",
    "name": "08-08 六角板牙",
    "filename": "08-08 六角板牙.glb",
    "src": "./assets/models/cutting-tools/08-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-08/preview.png",
    "size": 1659896,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-08 六角板牙\n类型　螺纹刀具\n\n加工用途\n用六角外形的板牙切制或修整相应规格外螺纹，便于与配套扳手夹持。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-09",
    "name": "08-09 开口可调圆板牙",
    "filename": "08-09 开口可调圆板牙.glb",
    "src": "./assets/models/cutting-tools/08-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-09/preview.png",
    "size": 1699400,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-09 开口可调圆板牙\n类型　螺纹刀具\n\n加工用途\n切制外螺纹并在板牙允许的范围内调节切入量，适用于分步套丝和修整。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-10",
    "name": "08-10 外螺纹车刀",
    "filename": "08-10 外螺纹车刀.glb",
    "src": "./assets/models/cutting-tools/08-10/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-10/preview.png",
    "size": 88916,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-10 外螺纹车刀\n类型　螺纹刀具\n\n加工用途\n在车床上沿轴向同步车削外螺纹，用于轴、螺栓和接头外牙。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-11",
    "name": "08-11 内螺纹车刀",
    "filename": "08-11 内螺纹车刀.glb",
    "src": "./assets/models/cutting-tools/08-11/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-11/preview.png",
    "size": 90608,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-11 内螺纹车刀\n类型　螺纹刀具\n\n加工用途\n伸入预制孔后按螺距同步进给，车削螺母、阀体或套件的内螺纹。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-12",
    "name": "08-12 单牙螺纹铣刀",
    "filename": "08-12 单牙螺纹铣刀.glb",
    "src": "./assets/models/cutting-tools/08-12/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-12/preview.png",
    "size": 1415648,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-12 单牙螺纹铣刀\n类型　螺纹刀具\n\n加工用途\n使用单牙切削刃螺旋插补加工内外螺纹，适合孔深、螺距或避让条件有限的位置。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-13",
    "name": "08-13 多牙螺纹铣刀",
    "filename": "08-13 多牙螺纹铣刀.glb",
    "src": "./assets/models/cutting-tools/08-13/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-13/preview.png",
    "size": 3351764,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-13 多牙螺纹铣刀\n类型　螺纹刀具\n\n加工用途\n利用多排螺纹刃沿螺旋轨迹加工与规格匹配的内外螺纹，适合批量加工。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-14",
    "name": "08-14 钻孔螺纹铣削复合刀",
    "filename": "08-14 钻孔螺纹铣削复合刀.glb",
    "src": "./assets/models/cutting-tools/08-14/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-14/preview.png",
    "size": 4861172,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-14 钻孔螺纹铣削复合刀\n类型　螺纹刀具\n\n加工用途\n先加工底孔再用螺旋插补切出内螺纹，减少钻孔与螺纹加工之间的换刀。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-15",
    "name": "08-15 螺纹旋风铣刀环",
    "filename": "08-15 螺纹旋风铣刀环.glb",
    "src": "./assets/models/cutting-tools/08-15/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-15/preview.png",
    "size": 521916,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-15 螺纹旋风铣刀环\n类型　螺纹刀具\n\n加工用途\n以环形刀盘围绕工件切削长螺旋轮廓，常用于长螺杆及深牙形外螺纹。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-08-16",
    "name": "08-16 自动开合螺纹切头",
    "filename": "08-16 自动开合螺纹切头.glb",
    "src": "./assets/models/cutting-tools/08-16/model.glb",
    "thumbnail": "./assets/models/cutting-tools/08-16/preview.png",
    "size": 381856,
    "builtin": true,
    "category": "08 螺纹刀具",
    "description": "08-16 自动开合螺纹切头\n类型　螺纹刀具\n\n加工用途\n刀梳闭合切削外螺纹，到达指定长度后开启退离，适用于重复套丝。\n\n查阅资料　Walter 螺纹刀具手册\nhttps://cdn.walter-tools.com/files/sitecollectiondocuments/downloads/global/manuals/en-gb/handbook-prototyp-threading-2012-en.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-01",
    "name": "09-01 圆柱齿轮滚刀",
    "filename": "09-01 圆柱齿轮滚刀.glb",
    "src": "./assets/models/cutting-tools/09-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-01/preview.png",
    "size": 3444476,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-01 圆柱齿轮滚刀\n类型　齿形刀具\n\n加工用途\n在滚齿机上以展成方式切削直齿或斜齿圆柱外齿轮。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-02",
    "name": "09-02 蜗轮滚刀",
    "filename": "09-02 蜗轮滚刀.glb",
    "src": "./assets/models/cutting-tools/09-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-02/preview.png",
    "size": 2512344,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-02 蜗轮滚刀\n类型　齿形刀具\n\n加工用途\n与目标蜗杆参数匹配后滚切蜗轮齿槽，使齿面适配蜗杆啮合。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-03",
    "name": "09-03 花键滚刀",
    "filename": "09-03 花键滚刀.glb",
    "src": "./assets/models/cutting-tools/09-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-03/preview.png",
    "size": 4611880,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-03 花键滚刀\n类型　齿形刀具\n\n加工用途\n展成加工外花键齿形，用于传动轴和具有沟槽的外花键零件。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-04",
    "name": "09-04 链轮滚刀",
    "filename": "09-04 链轮滚刀.glb",
    "src": "./assets/models/cutting-tools/09-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-04/preview.png",
    "size": 2715180,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-04 链轮滚刀\n类型　齿形刀具\n\n加工用途\n以展成运动加工链轮齿槽，使其符合对应链节节距和滚子轮廓。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-05",
    "name": "09-05 齿端倒角滚刀",
    "filename": "09-05 齿端倒角滚刀.glb",
    "src": "./assets/models/cutting-tools/09-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-05/preview.png",
    "size": 2503928,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-05 齿端倒角滚刀\n类型　齿形刀具\n\n加工用途\n在齿轮齿端加工倒角，用于改善装配和消除齿端锐边。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-06",
    "name": "09-06 盘形插齿刀",
    "filename": "09-06 盘形插齿刀.glb",
    "src": "./assets/models/cutting-tools/09-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-06/preview.png",
    "size": 222660,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-06 盘形插齿刀\n类型　齿形刀具\n\n加工用途\n以往复切削和同步转动展成齿形，适用于内齿、外齿或靠近台肩的位置。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-07",
    "name": "09-07 斜齿插齿刀",
    "filename": "09-07 斜齿插齿刀.glb",
    "src": "./assets/models/cutting-tools/09-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-07/preview.png",
    "size": 222676,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-07 斜齿插齿刀\n类型　齿形刀具\n\n加工用途\n配合相应插齿机运动展成斜齿轮，对应目标螺旋方向和螺旋角。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-08",
    "name": "09-08 柄式插齿刀",
    "filename": "09-08 柄式插齿刀.glb",
    "src": "./assets/models/cutting-tools/09-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-08/preview.png",
    "size": 183228,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-08 柄式插齿刀\n类型　齿形刀具\n\n加工用途\n加工空间狭窄的内外齿或花键，柄式结构有利于较小直径和较深位置的可达性。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-09",
    "name": "09-09 强力车齿刀",
    "filename": "09-09 强力车齿刀.glb",
    "src": "./assets/models/cutting-tools/09-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-09/preview.png",
    "size": 214220,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-09 强力车齿刀\n类型　齿形刀具\n\n加工用途\n采用交错轴同步回转连续切出内外齿或花键，常用于内齿圈。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-10",
    "name": "09-10 盘形剃齿刀",
    "filename": "09-10 盘形剃齿刀.glb",
    "src": "./assets/models/cutting-tools/09-10/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-10/preview.png",
    "size": 925872,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-10 盘形剃齿刀\n类型　齿形刀具\n\n加工用途\n在可剃削的工艺阶段精整齿面，改善圆柱齿轮的表面质量和局部齿形。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-11",
    "name": "09-11 盘形模数铣刀",
    "filename": "09-11 盘形模数铣刀.glb",
    "src": "./assets/models/cutting-tools/09-11/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-11/preview.png",
    "size": 191192,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-11 盘形模数铣刀\n类型　齿形刀具\n\n加工用途\n用匹配模数和齿数范围的成形刃逐槽铣齿，常用于单件和小批量齿轮。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-12",
    "name": "09-12 链轮成形铣刀",
    "filename": "09-12 链轮成形铣刀.glb",
    "src": "./assets/models/cutting-tools/09-12/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-12/preview.png",
    "size": 159100,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-12 链轮成形铣刀\n类型　齿形刀具\n\n加工用途\n以成形刀刃逐槽铣出链轮齿廓，适用于对应节距的链轮加工。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-13",
    "name": "09-13 锥齿轮端面铣齿刀盘",
    "filename": "09-13 锥齿轮端面铣齿刀盘.glb",
    "src": "./assets/models/cutting-tools/09-13/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-13/preview.png",
    "size": 668064,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-13 锥齿轮端面铣齿刀盘\n类型　齿形刀具\n\n加工用途\n通过刀盘上的成组刀条加工配套的锥齿轮齿面，常用于弧齿锥齿轮。\n\n查阅资料　Gleason 锥齿轮刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-bevel-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-14",
    "name": "09-14 齿条式梳齿刀",
    "filename": "09-14 齿条式梳齿刀.glb",
    "src": "./assets/models/cutting-tools/09-14/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-14/preview.png",
    "size": 82788,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-14 齿条式梳齿刀\n类型　齿形刀具\n\n加工用途\n用齿条状刀刃配合相对滚动和往复运动，展成圆柱外齿形。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-15",
    "name": "09-15 碗形插齿刀",
    "filename": "09-15 碗形插齿刀.glb",
    "src": "./assets/models/cutting-tools/09-15/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-15/preview.png",
    "size": 250676,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-15 碗形插齿刀\n类型　齿形刀具\n\n加工用途\n在工件附近有凸肩或台阶时插齿，碗形刀体提供必要的结构让位。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-16",
    "name": "09-16 同步带轮滚刀",
    "filename": "09-16 同步带轮滚刀.glb",
    "src": "./assets/models/cutting-tools/09-16/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-16/preview.png",
    "size": 3477480,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-16 同步带轮滚刀\n类型　齿形刀具\n\n加工用途\n滚切与同步带节距和齿形相配的带轮齿槽。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-17",
    "name": "09-17 直齿锥齿轮铣刀盘",
    "filename": "09-17 直齿锥齿轮铣刀盘.glb",
    "src": "./assets/models/cutting-tools/09-17/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-17/preview.png",
    "size": 346820,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-17 直齿锥齿轮铣刀盘\n类型　齿形刀具\n\n加工用途\n用匹配的刀盘切削直齿锥齿轮的齿槽和齿面。\n\n查阅资料　Gleason 锥齿轮刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-bevel-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-09-18",
    "name": "09-18 齿形飞刀",
    "filename": "09-18 齿形飞刀.glb",
    "src": "./assets/models/cutting-tools/09-18/model.glb",
    "thumbnail": "./assets/models/cutting-tools/09-18/preview.png",
    "size": 118540,
    "builtin": true,
    "category": "09 齿形刀具",
    "description": "09-18 齿形飞刀\n类型　齿形刀具\n\n加工用途\n用单一成形刃逐槽切齿或修整指定齿形，适用于低批量或专用轮廓。\n\n查阅资料　Gleason 切齿刀具\nhttps://www.gleason.com/en/products/machines/bevel/overview/overview/brochures/brochure-cylindrical-gear-manufacturing-solutions\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-01",
    "name": "10-01 双金属带锯条",
    "filename": "10-01 双金属带锯条.glb",
    "src": "./assets/models/cutting-tools/10-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-01/preview.png",
    "size": 122992,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-01 双金属带锯条\n类型　锯条及锯片\n\n加工用途\n在带锯床上连续下料，常用于普通钢材、棒材、型材和管材。\n\n查阅资料　Lennartz 带锯条\nhttps://www.lennartz.de/en/products/band-saw-blades/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-02",
    "name": "10-02 硬质合金齿带锯条",
    "filename": "10-02 硬质合金齿带锯条.glb",
    "src": "./assets/models/cutting-tools/10-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-02/preview.png",
    "size": 123052,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-02 硬质合金齿带锯条\n类型　锯条及锯片\n\n加工用途\n带锯下料较难切削或高磨蚀性材料，也适用于能承受较高切削负荷的生产场合。\n\n查阅资料　Lennartz 带锯条\nhttps://www.lennartz.de/en/products/band-saw-blades/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-03",
    "name": "10-03 高速钢冷锯片",
    "filename": "10-03 高速钢冷锯片.glb",
    "src": "./assets/models/cutting-tools/10-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-03/preview.png",
    "size": 177404,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-03 高速钢冷锯片\n类型　锯条及锯片\n\n加工用途\n在冷锯机上切断金属棒材、管材或型材，常用于需要平整断面的下料。\n\n查阅资料　Lennartz 金属圆锯片\nhttps://www.lennartz.de/en/products/metal-cutting-circular-saw-blades\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-04",
    "name": "10-04 硬质合金齿圆锯片",
    "filename": "10-04 硬质合金齿圆锯片.glb",
    "src": "./assets/models/cutting-tools/10-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-04/preview.png",
    "size": 190716,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-04 硬质合金齿圆锯片\n类型　锯条及锯片\n\n加工用途\n在金属圆锯床上批量切断棒料或型材，齿材和齿形按冷锯对象选择。\n\n查阅资料　Lennartz 金属圆锯片\nhttps://www.lennartz.de/en/products/metal-cutting-circular-saw-blades\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-05",
    "name": "10-05 金属陶瓷齿圆锯片",
    "filename": "10-05 金属陶瓷齿圆锯片.glb",
    "src": "./assets/models/cutting-tools/10-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-05/preview.png",
    "size": 195768,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-05 金属陶瓷齿圆锯片\n类型　锯条及锯片\n\n加工用途\n用于对应高速冷锯工况的钢材棒料等下料，常见于高速批量直切。\n\n查阅资料　Lennartz 金属圆锯片\nhttps://www.lennartz.de/en/products/metal-cutting-circular-saw-blades\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-06",
    "name": "10-06 高速钢镶齿块圆锯片",
    "filename": "10-06 高速钢镶齿块圆锯片.glb",
    "src": "./assets/models/cutting-tools/10-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-06/preview.png",
    "size": 539756,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-06 高速钢镶齿块圆锯片\n类型　锯条及锯片\n\n加工用途\n在大型冷锯设备上切断大截面金属，使用分段镶齿结构更换磨损齿段。\n\n查阅资料　Lennartz 金属圆锯片\nhttps://www.lennartz.de/en/products/metal-cutting-circular-saw-blades\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-07",
    "name": "10-07 热锯片",
    "filename": "10-07 热锯片.glb",
    "src": "./assets/models/cutting-tools/10-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-07/preview.png",
    "size": 152016,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-07 热锯片\n类型　锯条及锯片\n\n加工用途\n在热加工生产线上切断高温轧材、型钢或棒料。\n\n查阅资料　Lennartz 金属圆锯片\nhttps://www.lennartz.de/en/products/metal-cutting-circular-saw-blades\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-08",
    "name": "10-08 手用钢锯条",
    "filename": "10-08 手用钢锯条.glb",
    "src": "./assets/models/cutting-tools/10-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-08/preview.png",
    "size": 195704,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-08 手用钢锯条\n类型　锯条及锯片\n\n加工用途\n安装在手锯架上切断或开缝小型金属棒材、薄板和管材。\n\n查阅资料　Lennartz 金属圆锯片\nhttps://www.lennartz.de/en/products/metal-cutting-circular-saw-blades\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-09",
    "name": "10-09 机用弓锯条",
    "filename": "10-09 机用弓锯条.glb",
    "src": "./assets/models/cutting-tools/10-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-09/preview.png",
    "size": 160580,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-09 机用弓锯条\n类型　锯条及锯片\n\n加工用途\n安装在机用弓锯上通过往复运动切断金属坯料。\n\n查阅资料　Lennartz 金属圆锯片\nhttps://www.lennartz.de/en/products/metal-cutting-circular-saw-blades\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-10",
    "name": "10-10 金属往复锯条",
    "filename": "10-10 金属往复锯条.glb",
    "src": "./assets/models/cutting-tools/10-10/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-10/preview.png",
    "size": 101152,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-10 金属往复锯条\n类型　锯条及锯片\n\n加工用途\n用于便携式往复锯切断管材、型材或安装和拆卸中的金属件。\n\n查阅资料　Lennartz 金属圆锯片\nhttps://www.lennartz.de/en/products/metal-cutting-circular-saw-blades\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-10-11",
    "name": "10-11 金属曲线锯条",
    "filename": "10-11 金属曲线锯条.glb",
    "src": "./assets/models/cutting-tools/10-11/model.glb",
    "thumbnail": "./assets/models/cutting-tools/10-11/preview.png",
    "size": 118552,
    "builtin": true,
    "category": "10 锯条及锯片",
    "description": "10-11 金属曲线锯条\n类型　锯条及锯片\n\n加工用途\n装入曲线锯后沿曲线或短直线切割薄金属板和小型件。\n\n查阅资料　Lennartz 金属圆锯片\nhttps://www.lennartz.de/en/products/metal-cutting-circular-saw-blades\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-01",
    "name": "11-01 平锉",
    "filename": "11-01 平锉.glb",
    "src": "./assets/models/cutting-tools/11-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-01/preview.png",
    "size": 147976,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-01 平锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n手工锉修平面、直边和外角，去除小毛刺或少量加工余量。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-02",
    "name": "11-02 方锉",
    "filename": "11-02 方锉.glb",
    "src": "./assets/models/cutting-tools/11-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-02/preview.png",
    "size": 148024,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-02 方锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n锉修方孔、窄矩形槽和相交直角面，用于配合调整。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-03",
    "name": "11-03 圆锉",
    "filename": "11-03 圆锉.glb",
    "src": "./assets/models/cutting-tools/11-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-03/preview.png",
    "size": 1226344,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-03 圆锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n锉修圆孔、圆弧槽和凹圆轮廓，扩大或修整局部边缘。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-04",
    "name": "11-04 半圆锉",
    "filename": "11-04 半圆锉.glb",
    "src": "./assets/models/cutting-tools/11-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-04/preview.png",
    "size": 1199000,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-04 半圆锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n用平面和弧面分别修整平面、内圆弧和不同曲率的凹面。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-05",
    "name": "11-05 三角锉",
    "filename": "11-05 三角锉.glb",
    "src": "./assets/models/cutting-tools/11-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-05/preview.png",
    "size": 127196,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-05 三角锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n锉修 V 形槽、尖角和狭窄内角，也用于适配齿形的局部修整。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-06",
    "name": "11-06 刀形锉",
    "filename": "11-06 刀形锉.glb",
    "src": "./assets/models/cutting-tools/11-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-06/preview.png",
    "size": 127204,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-06 刀形锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n利用薄刃锉修锐角、狭缝和难以接近的槽底边线。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-07",
    "name": "11-07 针锉",
    "filename": "11-07 针锉.glb",
    "src": "./assets/models/cutting-tools/11-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-07/preview.png",
    "size": 1200120,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-07 针锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n锉修小型零件、窄槽、细部轮廓和微小毛刺。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-08",
    "name": "11-08 金刚石锉",
    "filename": "11-08 金刚石锉.glb",
    "src": "./assets/models/cutting-tools/11-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-08/preview.png",
    "size": 1225792,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-08 金刚石锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n以金刚石磨粒精修高硬度材料、小刃口和精细轮廓，常用于无法用普通锉高效修整的部位。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-09",
    "name": "11-09 圆柱形旋转锉",
    "filename": "11-09 圆柱形旋转锉.glb",
    "src": "./assets/models/cutting-tools/11-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-09/preview.png",
    "size": 1868460,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-09 圆柱形旋转锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n去除平面、直壁和外边上的毛刺，亦用于修整焊缝与铸件。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-10",
    "name": "11-10 球形旋转锉",
    "filename": "11-10 球形旋转锉.glb",
    "src": "./assets/models/cutting-tools/11-10/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-10/preview.png",
    "size": 1525852,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-10 球形旋转锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n修整凹球面、圆形孔口和内圆角，去除曲面边缘毛刺。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-11",
    "name": "11-11 椭圆形旋转锉",
    "filename": "11-11 椭圆形旋转锉.glb",
    "src": "./assets/models/cutting-tools/11-11/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-11/preview.png",
    "size": 1866960,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-11 椭圆形旋转锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n修整曲率连续的凹槽和曲面过渡，适用于圆柱和球形锉之间的轮廓。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-12",
    "name": "11-12 火焰形旋转锉",
    "filename": "11-12 火焰形旋转锉.glb",
    "src": "./assets/models/cutting-tools/11-12/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-12/preview.png",
    "size": 1866484,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-12 火焰形旋转锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n对狭角和曲面过渡部位去毛刺，尖端可接近较窄凹部。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-13",
    "name": "11-13 树形旋转锉",
    "filename": "11-13 树形旋转锉.glb",
    "src": "./assets/models/cutting-tools/11-13/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-13/preview.png",
    "size": 1868300,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-13 树形旋转锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n修整不易接近的轮廓、窄槽和锥形内角，具体接触面取决于端部形状。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-14",
    "name": "11-14 锥形旋转锉",
    "filename": "11-14 锥形旋转锉.glb",
    "src": "./assets/models/cutting-tools/11-14/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-14/preview.png",
    "size": 1488672,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-14 锥形旋转锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n修整斜面、锥孔边缘和狭窄转角，可用于局部倒角。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-15",
    "name": "11-15 倒锥形旋转锉",
    "filename": "11-15 倒锥形旋转锉.glb",
    "src": "./assets/models/cutting-tools/11-15/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-15/preview.png",
    "size": 1868024,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-15 倒锥形旋转锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n从背侧修整凹槽、反扣及肩部毛刺，适合普通直锉难以接近的区域。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-16",
    "name": "11-16 圆盘形旋转锉",
    "filename": "11-16 圆盘形旋转锉.glb",
    "src": "./assets/models/cutting-tools/11-16/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-16/preview.png",
    "size": 1487016,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-16 圆盘形旋转锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n用狭窄盘缘加工浅槽、修整窄缝和侧边毛刺。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-17",
    "name": "11-17 平面刮刀",
    "filename": "11-17 平面刮刀.glb",
    "src": "./assets/models/cutting-tools/11-17/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-17/preview.png",
    "size": 65572,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-17 平面刮刀\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n手工刮削导轨、平台和配合面上的高点，用于校正接触斑点和配合。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-18",
    "name": "11-18 三角刮刀",
    "filename": "11-18 三角刮刀.glb",
    "src": "./assets/models/cutting-tools/11-18/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-18/preview.png",
    "size": 63480,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-18 三角刮刀\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n刮修狭小内角、孔壁或环状配合面的局部高点和毛刺。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-19",
    "name": "11-19 钩刃去毛刺刀",
    "filename": "11-19 钩刃去毛刺刀.glb",
    "src": "./assets/models/cutting-tools/11-19/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-19/preview.png",
    "size": 70020,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-19 钩刃去毛刺刀\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n沿孔口、槽缘或板边拉削小毛刺，钩刃适于从背面或狭窄位置接触。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-20",
    "name": "11-20 机用正反去毛刺刀",
    "filename": "11-20 机用正反去毛刺刀.glb",
    "src": "./assets/models/cutting-tools/11-20/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-20/preview.png",
    "size": 89988,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-20 机用正反去毛刺刀\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n在同一装夹中加工通孔的入口和背面边缘，消除钻孔毛刺。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-21",
    "name": "11-21 交叉孔去毛刺刀",
    "filename": "11-21 交叉孔去毛刺刀.glb",
    "src": "./assets/models/cutting-tools/11-21/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-21/preview.png",
    "size": 97236,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-21 交叉孔去毛刺刀\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n去除两孔相交处形成的内部毛刺，适用于液压流道、歧管和阀体交叉孔。\n\n查阅资料　HEULE 交叉孔去毛刺\nhttps://www.heule.com/en/tools/deburring/x-bores\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-22",
    "name": "11-22 扁錾",
    "filename": "11-22 扁錾.glb",
    "src": "./assets/models/cutting-tools/11-22/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-22/preview.png",
    "size": 40928,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-22 扁錾\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n錾除金属凸起、铆钉头或多余材料，也可切开薄金属及修整边缘。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-23",
    "name": "11-23 窄錾",
    "filename": "11-23 窄錾.glb",
    "src": "./assets/models/cutting-tools/11-23/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-23/preview.png",
    "size": 40936,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-23 窄錾\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n錾削窄槽或较难接近的局部材料，适用于沟槽和边角修整。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-24",
    "name": "11-24 管端内外倒角刀",
    "filename": "11-24 管端内外倒角刀.glb",
    "src": "./assets/models/cutting-tools/11-24/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-24/preview.png",
    "size": 306512,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-24 管端内外倒角刀\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n一次修整切断后金属管端的内外边缘，形成装配和焊前所需倒角。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-25",
    "name": "11-25 板边修边刀",
    "filename": "11-25 板边修边刀.glb",
    "src": "./assets/models/cutting-tools/11-25/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-25/preview.png",
    "size": 164568,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-25 板边修边刀\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n修整金属板边的毛刺、飞边和局部高点，也可加工小倒角。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-11-26",
    "name": "11-26 弯锉",
    "filename": "11-26 弯锉.glb",
    "src": "./assets/models/cutting-tools/11-26/model.glb",
    "thumbnail": "./assets/models/cutting-tools/11-26/preview.png",
    "size": 150700,
    "builtin": true,
    "category": "11 锉刀刮刀及去毛刺工具",
    "description": "11-26 弯锉\n类型　锉刀刮刀及去毛刺工具\n\n加工用途\n用弯折工作端锉修内侧曲面、凹座及手柄无法直线伸入的位置。\n\n查阅资料　PFERD 旋转锉\nhttps://us.pferd.com/en/knowledge/tools/most-important-basics-tc-burrs/\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-01",
    "name": "12-01 薄片切割砂轮",
    "filename": "12-01 薄片切割砂轮.glb",
    "src": "./assets/models/cutting-tools/12-01/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-01/preview.png",
    "size": 41000,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-01 薄片切割砂轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n以薄型固结磨粒切断金属棒、薄板和型材，形成窄切口。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-02",
    "name": "12-02 平形砂轮",
    "filename": "12-02 平形砂轮.glb",
    "src": "./assets/models/cutting-tools/12-02/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-02/preview.png",
    "size": 46180,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-02 平形砂轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n以轮缘或指定工作面磨削平面、外圆或刀具刃面，具体用法取决于砂轮型式。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-03",
    "name": "12-03 杯形砂轮",
    "filename": "12-03 杯形砂轮.glb",
    "src": "./assets/models/cutting-tools/12-03/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-03/preview.png",
    "size": 63428,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-03 杯形砂轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n以杯口端面磨削工具、平面和与内部凹腔相邻的表面。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-04",
    "name": "12-04 碟形砂轮",
    "filename": "12-04 碟形砂轮.glb",
    "src": "./assets/models/cutting-tools/12-04/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-04/preview.png",
    "size": 66920,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-04 碟形砂轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n用碟形轮缘进入狭窄区域磨削，常见于刀具刃磨和成形轮廓修整。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-05",
    "name": "12-05 筒形砂轮",
    "filename": "12-05 筒形砂轮.glb",
    "src": "./assets/models/cutting-tools/12-05/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-05/preview.png",
    "size": 46148,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-05 筒形砂轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n利用筒形砂轮的环形端面磨削平面，常与立轴平面磨床配合。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-06",
    "name": "12-06 金刚石砂轮",
    "filename": "12-06 金刚石砂轮.glb",
    "src": "./assets/models/cutting-tools/12-06/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-06/preview.png",
    "size": 71084,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-06 金刚石砂轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n磨削与金刚石磨料匹配的硬质合金及其他难磨材料，用于高精度成形或刃磨。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-07",
    "name": "12-07 带柄磨头",
    "filename": "12-07 带柄磨头.glb",
    "src": "./assets/models/cutting-tools/12-07/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-07/preview.png",
    "size": 60824,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-07 带柄磨头\n类型　磨削珩磨及研磨工具\n\n加工用途\n装于电磨或主轴，对内孔、沟槽及小面积轮廓做局部磨削或去毛刺。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-08",
    "name": "12-08 百叶轮",
    "filename": "12-08 百叶轮.glb",
    "src": "./assets/models/cutting-tools/12-08/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-08/preview.png",
    "size": 503896,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-08 百叶轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n使用柔性磨料页片跟随轮廓，修整焊缝、边缘和金属零件表面。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-09",
    "name": "12-09 多油石内孔珩磨头",
    "filename": "12-09 多油石内孔珩磨头.glb",
    "src": "./assets/models/cutting-tools/12-09/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-09/preview.png",
    "size": 176164,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-09 多油石内孔珩磨头\n类型　磨削珩磨及研磨工具\n\n加工用途\n用多块油石在内孔往复珩磨，改善孔径、几何精度和表面纹理。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-10",
    "name": "12-10 超精油石工具",
    "filename": "12-10 超精油石工具.glb",
    "src": "./assets/models/cutting-tools/12-10/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-10/preview.png",
    "size": 213856,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-10 超精油石工具\n类型　磨削珩磨及研磨工具\n\n加工用途\n以小磨削量精整已磨表面，用于轴颈、滚道等对粗糙度要求高的工件。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-11",
    "name": "12-11 平面研磨盘",
    "filename": "12-11 平面研磨盘.glb",
    "src": "./assets/models/cutting-tools/12-11/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-11/preview.png",
    "size": 566212,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-11 平面研磨盘\n类型　磨削珩磨及研磨工具\n\n加工用途\n配合磨粒在平面上进行研磨，提高端面、密封面或精密件的平面度和表面质量。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-12",
    "name": "12-12 可胀内孔研磨棒",
    "filename": "12-12 可胀内孔研磨棒.glb",
    "src": "./assets/models/cutting-tools/12-12/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-12/preview.png",
    "size": 1462948,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-12 可胀内孔研磨棒\n类型　磨削珩磨及研磨工具\n\n加工用途\n配合磨料精修孔径与内孔表面，可胀结构便于调整接触和补偿磨损。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-13",
    "name": "12-13 环形砂带",
    "filename": "12-13 环形砂带.glb",
    "src": "./assets/models/cutting-tools/12-13/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-13/preview.png",
    "size": 66456,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-13 环形砂带\n类型　磨削珩磨及研磨工具\n\n加工用途\n装在砂带设备上连续磨削、去毛刺或拉丝，常用于金属板、管和型材。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-14",
    "name": "12-14 柔性球头珩磨刷",
    "filename": "12-14 柔性球头珩磨刷.glb",
    "src": "./assets/models/cutting-tools/12-14/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-14/preview.png",
    "size": 1062500,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-14 柔性球头珩磨刷\n类型　磨削珩磨及研磨工具\n\n加工用途\n在内孔形成较均匀的珩磨纹理，去除轻微毛刺和釉化层，常用于表面调理。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-15",
    "name": "12-15 无纺布层叠磨轮",
    "filename": "12-15 无纺布层叠磨轮.glb",
    "src": "./assets/models/cutting-tools/12-15/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-15/preview.png",
    "size": 688168,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-15 无纺布层叠磨轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n在金属轮廓和焊缝周围混合过渡、去轻微氧化层并改善表面外观。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-16",
    "name": "12-16 布基抛光轮",
    "filename": "12-16 布基抛光轮.glb",
    "src": "./assets/models/cutting-tools/12-16/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-16/preview.png",
    "size": 579540,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-16 布基抛光轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n配合抛光蜡或抛光膏精抛金属表面，获得更光滑或更亮的外观。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-17",
    "name": "12-17 展成磨齿蜗杆砂轮",
    "filename": "12-17 展成磨齿蜗杆砂轮.glb",
    "src": "./assets/models/cutting-tools/12-17/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-17/preview.png",
    "size": 2043640,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-17 展成磨齿蜗杆砂轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n用蜗杆形砂轮与齿轮同步展成磨削，精加工圆柱齿轮齿面。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-18",
    "name": "12-18 单线成形螺纹磨砂轮",
    "filename": "12-18 单线成形螺纹磨砂轮.glb",
    "src": "./assets/models/cutting-tools/12-18/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-18/preview.png",
    "size": 65288,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-18 单线成形螺纹磨砂轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n以单线成形砂轮精磨指定牙型，常用于精密丝杠、螺纹量规或螺纹工具。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-19",
    "name": "12-19 分段杯形砂轮",
    "filename": "12-19 分段杯形砂轮.glb",
    "src": "./assets/models/cutting-tools/12-19/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-19/preview.png",
    "size": 196316,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-19 分段杯形砂轮\n类型　磨削珩磨及研磨工具\n\n加工用途\n以分段环形工作面磨削大平面或铸件表面，分段间隙有利于排屑和散热。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-20",
    "name": "12-20 单行程金刚石珩磨工具",
    "filename": "12-20 单行程金刚石珩磨工具.glb",
    "src": "./assets/models/cutting-tools/12-20/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-20/preview.png",
    "size": 1450536,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-20 单行程金刚石珩磨工具\n类型　磨削珩磨及研磨工具\n\n加工用途\n通过一次轴向行程用金刚石磨粒精整孔径、圆度及表面质量。\n\n查阅资料　Sunnen 单行程珩磨\nhttps://www.sunnen.com/products/vss-2-single-stroke-honing-r-system\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-21",
    "name": "12-21 纤维砂碟",
    "filename": "12-21 纤维砂碟.glb",
    "src": "./assets/models/cutting-tools/12-21/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-21/preview.png",
    "size": 53116,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-21 纤维砂碟\n类型　磨削珩磨及研磨工具\n\n加工用途\n配合背托盘用于磨去焊缝余高、倒钝边缘或修整金属表面。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  },
  {
    "id": "cutting-tool-12-22",
    "name": "12-22 阀座研具",
    "filename": "12-22 阀座研具.glb",
    "src": "./assets/models/cutting-tools/12-22/model.glb",
    "thumbnail": "./assets/models/cutting-tools/12-22/preview.png",
    "size": 107068,
    "builtin": true,
    "category": "12 磨削珩磨及研磨工具",
    "description": "12-22 阀座研具\n类型　磨削珩磨及研磨工具\n\n加工用途\n与适配磨料配合研合阀座密封面，改善阀座接触带的连续性和贴合。\n\n查阅资料　Norton 工业磨具\nhttps://www.nortonabrasives.com/sites/mac3-acs-norton/files/2024-03/Norton%20Industrial%20Catalogue.pdf\n",
    "toolModel": true
  }
]);

;
/* src/data/cnc-machines.js */
const CNC_MACHINE_CATALOG = [
  {
    "id": "cnc-machine-01",
    "group": "machines",
    "name": "海天精工 VMC850 II",
    "filename": "海天精工 VMC850 II.glb",
    "src": "./assets/models/cnc-machines/01/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/01/preview.jpg?v=cnc-static-20261211",
    "size": 2188836,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-02",
    "group": "machines",
    "name": "HAAS VF-2",
    "filename": "HAAS VF-2.glb",
    "src": "./assets/models/cnc-machines/02/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/02/preview.jpg?v=cnc-static-20261211",
    "size": 5379864,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-03",
    "group": "machines",
    "name": "OKUMA GENOS M560-V",
    "filename": "OKUMA GENOS M560-V.glb",
    "src": "./assets/models/cnc-machines/03/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/03/preview.jpg?v=cnc-static-20261211",
    "size": 2145444,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-04",
    "group": "machines",
    "name": "Brother SPEEDIO S700Xd2",
    "filename": "Brother SPEEDIO S700Xd2.glb",
    "src": "./assets/models/cnc-machines/04/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/04/preview.jpg?v=cnc-static-20261211",
    "size": 2448100,
    "builtin": true,
    "category": "钻攻中心"
  },
  {
    "id": "cnc-machine-05",
    "group": "machines",
    "name": "FANUC ROBODRILL a-D21LiB5 Plus",
    "filename": "FANUC ROBODRILL a-D21LiB5 Plus.glb",
    "src": "./assets/models/cnc-machines/05/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/05/preview.jpg?v=cnc-static-20261211",
    "size": 2784296,
    "builtin": true,
    "category": "钻攻中心"
  },
  {
    "id": "cnc-machine-06",
    "group": "machines",
    "name": "纽威数控 HE50D",
    "filename": "纽威数控 HE50D.glb",
    "src": "./assets/models/cnc-machines/06/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/06/preview.jpg?v=cnc-static-20261211",
    "size": 2327848,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-07",
    "group": "machines",
    "name": "DMG MORI NHX 5000 4th Gen",
    "filename": "DMG MORI NHX 5000 4th Gen.glb",
    "src": "./assets/models/cnc-machines/07/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/07/preview.jpg?v=cnc-static-20261211",
    "size": 2611976,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-08",
    "group": "machines",
    "name": "北京精雕 JDGR400T",
    "filename": "北京精雕 JDGR400T.glb",
    "src": "./assets/models/cnc-machines/08/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/08/preview.jpg?v=cnc-static-20261211",
    "size": 2449288,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-09",
    "group": "machines",
    "name": "DMG MORI DMU 50 3rd Gen",
    "filename": "DMG MORI DMU 50 3rd Gen.glb",
    "src": "./assets/models/cnc-machines/09/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/09/preview.jpg?v=cnc-static-20261211",
    "size": 2377416,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-10",
    "group": "machines",
    "name": "MAZAK VARIAXIS i-600 NEO",
    "filename": "MAZAK VARIAXIS i-600 NEO.glb",
    "src": "./assets/models/cnc-machines/10/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/10/preview.jpg?v=cnc-static-20261211",
    "size": 2576496,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-11",
    "group": "machines",
    "name": "GROB G350",
    "filename": "GROB G350.glb",
    "src": "./assets/models/cnc-machines/11/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/11/preview.jpg?v=cnc-static-20261211",
    "size": 2248120,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-12",
    "group": "machines",
    "name": "宝鸡机床 CK7520",
    "filename": "宝鸡机床 CK7520.glb",
    "src": "./assets/models/cnc-machines/12/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/12/preview.jpg?v=cnc-static-20261211",
    "size": 1628380,
    "builtin": true,
    "category": "卧式车床"
  },
  {
    "id": "cnc-machine-13",
    "group": "machines",
    "name": "HAAS ST-20",
    "filename": "HAAS ST-20.glb",
    "src": "./assets/models/cnc-machines/13/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/13/preview.jpg?v=cnc-static-20261211",
    "size": 1765836,
    "builtin": true,
    "category": "卧式车床"
  },
  {
    "id": "cnc-machine-14",
    "group": "machines",
    "name": "DMG MORI NLX 2500",
    "filename": "DMG MORI NLX 2500.glb",
    "src": "./assets/models/cnc-machines/14/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/14/preview.jpg?v=cnc-static-20261211",
    "size": 1890220,
    "builtin": true,
    "category": "卧式车床"
  },
  {
    "id": "cnc-machine-15",
    "group": "machines",
    "name": "西铁城 Cincom L20 3rd Gen",
    "filename": "西铁城 Cincom L20 3rd Gen.glb",
    "src": "./assets/models/cnc-machines/15/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/15/preview.jpg?v=cnc-static-20261211",
    "size": 985028,
    "builtin": true,
    "category": "走心式车床"
  },
  {
    "id": "cnc-machine-16",
    "group": "machines",
    "name": "MAZAK INTEGREX i-250S NEO",
    "filename": "MAZAK INTEGREX i-250S NEO.glb",
    "src": "./assets/models/cnc-machines/16/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/16/preview.jpg?v=cnc-static-20261211",
    "size": 2061736,
    "builtin": true,
    "category": "车铣复合"
  },
  {
    "id": "cnc-machine-17",
    "group": "machines",
    "name": "海天精工 GU5HS",
    "filename": "海天精工 GU5HS.glb",
    "src": "./assets/models/cnc-machines/17/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/17/preview.jpg?v=cnc-static-20261211",
    "size": 2343040,
    "builtin": true,
    "category": "龙门加工中心"
  },
  {
    "id": "cnc-machine-18",
    "group": "machines",
    "name": "纽威数控 PM1230HA",
    "filename": "纽威数控 PM1230HA.glb",
    "src": "./assets/models/cnc-machines/18/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/18/preview.jpg?v=cnc-static-20261211",
    "size": 2792748,
    "builtin": true,
    "category": "龙门加工中心"
  },
  {
    "id": "cnc-machine-19",
    "group": "machines",
    "name": "Haas VF-4",
    "filename": "Haas VF-4.glb",
    "src": "./assets/models/cnc-machines/19/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/19/preview.jpg?v=cnc-static-20261211",
    "size": 2109188,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-20",
    "group": "machines",
    "name": "Brother R650Xd2",
    "filename": "Brother R650Xd2.glb",
    "src": "./assets/models/cnc-machines/20/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/20/preview.jpg?v=cnc-static-20261211",
    "size": 2648564,
    "builtin": true,
    "category": "钻攻中心"
  },
  {
    "id": "cnc-machine-21",
    "group": "machines",
    "name": "Haas UMC-500",
    "filename": "Haas UMC-500.glb",
    "src": "./assets/models/cnc-machines/21/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/21/preview.jpg?v=cnc-static-20261211",
    "size": 2429812,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-22",
    "group": "machines",
    "name": "DMG MORI CMX 800 V",
    "filename": "DMG MORI CMX 800 V.glb",
    "src": "./assets/models/cnc-machines/22/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/22/preview.jpg?v=cnc-static-20261211",
    "size": 2289436,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-23",
    "group": "machines",
    "name": "Makino a61nx",
    "filename": "Makino a61nx.glb",
    "src": "./assets/models/cnc-machines/23/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/23/preview.jpg?v=cnc-static-20261211",
    "size": 2283112,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-24",
    "group": "machines",
    "name": "Mazak VCN-700D",
    "filename": "Mazak VCN-700D.glb",
    "src": "./assets/models/cnc-machines/24/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/24/preview.jpg?v=cnc-static-20261211",
    "size": 2341380,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-25",
    "group": "machines",
    "name": "Haas EC-400",
    "filename": "Haas EC-400.glb",
    "src": "./assets/models/cnc-machines/25/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/25/preview.jpg?v=cnc-static-20261211",
    "size": 2271948,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-26",
    "group": "machines",
    "name": "Haas ST-30Y",
    "filename": "Haas ST-30Y.glb",
    "src": "./assets/models/cnc-machines/26/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/26/preview.jpg?v=cnc-static-20261211",
    "size": 1922656,
    "builtin": true,
    "category": "卧式车床"
  },
  {
    "id": "cnc-machine-27",
    "group": "machines",
    "name": "Haas GM-2",
    "filename": "Haas GM-2.glb",
    "src": "./assets/models/cnc-machines/27/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/27/preview.jpg?v=cnc-static-20261211",
    "size": 1659072,
    "builtin": true,
    "category": "龙门加工中心"
  },
  {
    "id": "cnc-machine-28",
    "group": "machines",
    "name": "Okuma GENOS L250II",
    "filename": "Okuma GENOS L250II.glb",
    "src": "./assets/models/cnc-machines/28/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/28/preview.jpg?v=cnc-static-20261211",
    "size": 1990256,
    "builtin": true,
    "category": "卧式车床"
  },
  {
    "id": "cnc-machine-29",
    "group": "machines",
    "name": "Okuma MU-5000V",
    "filename": "Okuma MU-5000V.glb",
    "src": "./assets/models/cnc-machines/29/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/29/preview.jpg?v=cnc-static-20261211",
    "size": 3146284,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-30",
    "group": "machines",
    "name": "Okuma MB-5000HII",
    "filename": "Okuma MB-5000HII.glb",
    "src": "./assets/models/cnc-machines/30/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/30/preview.jpg?v=cnc-static-20261211",
    "size": 3358404,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-31",
    "group": "machines",
    "name": "Okuma MULTUS B300II",
    "filename": "Okuma MULTUS B300II.glb",
    "src": "./assets/models/cnc-machines/31/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/31/preview.jpg?v=cnc-static-20261211",
    "size": 1921728,
    "builtin": true,
    "category": "车铣复合"
  },
  {
    "id": "cnc-machine-32",
    "group": "machines",
    "name": "Okuma MCR-A5CII",
    "filename": "Okuma MCR-A5CII.glb",
    "src": "./assets/models/cnc-machines/32/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/32/preview.jpg?v=cnc-static-20261211",
    "size": 2586036,
    "builtin": true,
    "category": "龙门加工中心"
  },
  {
    "id": "cnc-machine-33",
    "group": "machines",
    "name": "Brother W1000Xd2",
    "filename": "Brother W1000Xd2.glb",
    "src": "./assets/models/cnc-machines/33/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/33/preview.jpg?v=cnc-static-20261211",
    "size": 3008720,
    "builtin": true,
    "category": "钻攻中心"
  },
  {
    "id": "cnc-machine-34",
    "group": "machines",
    "name": "Brother U500Xd2",
    "filename": "Brother U500Xd2.glb",
    "src": "./assets/models/cnc-machines/34/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/34/preview.jpg?v=cnc-static-20261211",
    "size": 2847120,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-35",
    "group": "machines",
    "name": "Brother M300Xd1",
    "filename": "Brother M300Xd1.glb",
    "src": "./assets/models/cnc-machines/35/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/35/preview.jpg?v=cnc-static-20261211",
    "size": 2584028,
    "builtin": true,
    "category": "车铣复合"
  },
  {
    "id": "cnc-machine-36",
    "group": "machines",
    "name": "FANUC ROBODRILL D54C",
    "filename": "FANUC ROBODRILL D54C.glb",
    "src": "./assets/models/cnc-machines/36/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/36/preview.jpg?v=cnc-static-20261211",
    "size": 3134060,
    "builtin": true,
    "category": "钻攻中心"
  },
  {
    "id": "cnc-machine-37",
    "group": "machines",
    "name": "FANUC ROBODRILL α-D28LiB5 ADV Plus Y500",
    "filename": "FANUC ROBODRILL α-D28LiB5 ADV Plus Y500.glb",
    "src": "./assets/models/cnc-machines/37/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/37/preview.jpg?v=cnc-static-20261211",
    "size": 2882256,
    "builtin": true,
    "category": "钻攻中心"
  },
  {
    "id": "cnc-machine-38",
    "group": "machines",
    "name": "Makino a51nx",
    "filename": "Makino a51nx.glb",
    "src": "./assets/models/cnc-machines/38/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/38/preview.jpg?v=cnc-static-20261211",
    "size": 2194832,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-39",
    "group": "machines",
    "name": "Makino D500",
    "filename": "Makino D500.glb",
    "src": "./assets/models/cnc-machines/39/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/39/preview.jpg?v=cnc-static-20261211",
    "size": 3469928,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-40",
    "group": "machines",
    "name": "Makino F5",
    "filename": "Makino F5.glb",
    "src": "./assets/models/cnc-machines/40/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/40/preview.jpg?v=cnc-static-20261211",
    "size": 1410068,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-41",
    "group": "machines",
    "name": "DN Solutions DNM 5700 S",
    "filename": "DN Solutions DNM 5700 S.glb",
    "src": "./assets/models/cnc-machines/41/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/41/preview.jpg?v=cnc-static-20261211",
    "size": 2197560,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-42",
    "group": "machines",
    "name": "DN Solutions DVF 5000 2nd",
    "filename": "DN Solutions DVF 5000 2nd.glb",
    "src": "./assets/models/cnc-machines/42/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/42/preview.jpg?v=cnc-static-20261211",
    "size": 2742088,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-43",
    "group": "machines",
    "name": "DN Solutions PUMA 2600",
    "filename": "DN Solutions PUMA 2600.glb",
    "src": "./assets/models/cnc-machines/43/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/43/preview.jpg?v=cnc-static-20261211",
    "size": 2202388,
    "builtin": true,
    "category": "卧式车床"
  },
  {
    "id": "cnc-machine-44",
    "group": "machines",
    "name": "DN Solutions SMX 2600",
    "filename": "DN Solutions SMX 2600.glb",
    "src": "./assets/models/cnc-machines/44/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/44/preview.jpg?v=cnc-static-20261211",
    "size": 2230876,
    "builtin": true,
    "category": "车铣复合"
  },
  {
    "id": "cnc-machine-45",
    "group": "machines",
    "name": "DMG MORI CMX 600 V",
    "filename": "DMG MORI CMX 600 V.glb",
    "src": "./assets/models/cnc-machines/45/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/45/preview.jpg?v=cnc-static-20261211",
    "size": 1790436,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-46",
    "group": "machines",
    "name": "DMG MORI CMX 1100 V",
    "filename": "DMG MORI CMX 1100 V.glb",
    "src": "./assets/models/cnc-machines/46/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/46/preview.jpg?v=cnc-static-20261211",
    "size": 1938008,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-47",
    "group": "machines",
    "name": "DMG MORI NHX 4000 4th Generation",
    "filename": "DMG MORI NHX 4000 4th Generation.glb",
    "src": "./assets/models/cnc-machines/47/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/47/preview.jpg?v=cnc-static-20261211",
    "size": 1723668,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-48",
    "group": "machines",
    "name": "DMG MORI NHX 5500",
    "filename": "DMG MORI NHX 5500.glb",
    "src": "./assets/models/cnc-machines/48/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/48/preview.jpg?v=cnc-static-20261211",
    "size": 2100544,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-49",
    "group": "machines",
    "name": "DMG MORI DMU 40",
    "filename": "DMG MORI DMU 40.glb",
    "src": "./assets/models/cnc-machines/49/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/49/preview.jpg?v=cnc-static-20261211",
    "size": 2937376,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-50",
    "group": "machines",
    "name": "DMG MORI CLX 350",
    "filename": "DMG MORI CLX 350.glb",
    "src": "./assets/models/cnc-machines/50/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/50/preview.jpg?v=cnc-static-20261211",
    "size": 2006704,
    "builtin": true,
    "category": "卧式车床"
  },
  {
    "id": "cnc-machine-51",
    "group": "machines",
    "name": "DMG MORI CLX 450 TC",
    "filename": "DMG MORI CLX 450 TC.glb",
    "src": "./assets/models/cnc-machines/51/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/51/preview.jpg?v=cnc-static-20261211",
    "size": 1919464,
    "builtin": true,
    "category": "车铣复合"
  },
  {
    "id": "cnc-machine-52",
    "group": "machines",
    "name": "Mazak VCN-600",
    "filename": "Mazak VCN-600.glb",
    "src": "./assets/models/cnc-machines/52/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/52/preview.jpg?v=cnc-static-20261211",
    "size": 1802980,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-53",
    "group": "machines",
    "name": "Mazak HCN-4000 NEO",
    "filename": "Mazak HCN-4000 NEO.glb",
    "src": "./assets/models/cnc-machines/53/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/53/preview.jpg?v=cnc-static-20261211",
    "size": 2113872,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-54",
    "group": "machines",
    "name": "Mazak HCN-5000 NEO",
    "filename": "Mazak HCN-5000 NEO.glb",
    "src": "./assets/models/cnc-machines/54/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/54/preview.jpg?v=cnc-static-20261211",
    "size": 2132404,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-55",
    "group": "machines",
    "name": "Mazak HCN-6800 NEO",
    "filename": "Mazak HCN-6800 NEO.glb",
    "src": "./assets/models/cnc-machines/55/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/55/preview.jpg?v=cnc-static-20261211",
    "size": 2211984,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-56",
    "group": "machines",
    "name": "Mazak QUICK TURN 200",
    "filename": "Mazak QUICK TURN 200.glb",
    "src": "./assets/models/cnc-machines/56/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/56/preview.jpg?v=cnc-static-20261211",
    "size": 1353320,
    "builtin": true,
    "category": "卧式车床"
  },
  {
    "id": "cnc-machine-57",
    "group": "machines",
    "name": "Mazak VARIAXIS i-700 NEO",
    "filename": "Mazak VARIAXIS i-700 NEO.glb",
    "src": "./assets/models/cnc-machines/57/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/57/preview.jpg?v=cnc-static-20261211",
    "size": 2520576,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-58",
    "group": "machines",
    "name": "GROB G150",
    "filename": "GROB G150.glb",
    "src": "./assets/models/cnc-machines/58/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/58/preview.jpg?v=cnc-static-20261211",
    "size": 2580916,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-59",
    "group": "machines",
    "name": "GROB G550",
    "filename": "GROB G550.glb",
    "src": "./assets/models/cnc-machines/59/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/59/preview.jpg?v=cnc-static-20261211",
    "size": 2640212,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-60",
    "group": "machines",
    "name": "GROB G750",
    "filename": "GROB G750.glb",
    "src": "./assets/models/cnc-machines/60/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/60/preview.jpg?v=cnc-static-20261211",
    "size": 2693220,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-61",
    "group": "machines",
    "name": "HERMLE C 22 GEN2",
    "filename": "HERMLE C 22 GEN2.glb",
    "src": "./assets/models/cnc-machines/61/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/61/preview.jpg?v=cnc-static-20261211",
    "size": 2536540,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-62",
    "group": "machines",
    "name": "HERMLE C 42 GEN2",
    "filename": "HERMLE C 42 GEN2.glb",
    "src": "./assets/models/cnc-machines/62/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/62/preview.jpg?v=cnc-static-20261211",
    "size": 2699484,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-63",
    "group": "machines",
    "name": "Matsuura MX-330",
    "filename": "Matsuura MX-330.glb",
    "src": "./assets/models/cnc-machines/63/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/63/preview.jpg?v=cnc-static-20261211",
    "size": 2401200,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-64",
    "group": "machines",
    "name": "Matsuura MX-520",
    "filename": "Matsuura MX-520.glb",
    "src": "./assets/models/cnc-machines/64/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/64/preview.jpg?v=cnc-static-20261211",
    "size": 2373592,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-65",
    "group": "machines",
    "name": "Matsuura MAM72-35V",
    "filename": "Matsuura MAM72-35V.glb",
    "src": "./assets/models/cnc-machines/65/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/65/preview.jpg?v=cnc-static-20261211",
    "size": 3150072,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-66",
    "group": "machines",
    "name": "Matsuura H.Plus-405",
    "filename": "Matsuura H.Plus-405.glb",
    "src": "./assets/models/cnc-machines/66/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/66/preview.jpg?v=cnc-static-20261211",
    "size": 2450120,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-67",
    "group": "machines",
    "name": "海天精工 CFV1100 II",
    "filename": "海天精工 CFV1100 II.glb",
    "src": "./assets/models/cnc-machines/67/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/67/preview.jpg?v=cnc-static-20261211",
    "size": 2314720,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-68",
    "group": "machines",
    "name": "海天精工 HPC500 II",
    "filename": "海天精工 HPC500 II.glb",
    "src": "./assets/models/cnc-machines/68/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/68/preview.jpg?v=cnc-static-20261211",
    "size": 2407396,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-69",
    "group": "machines",
    "name": "海天精工 HTC150 II",
    "filename": "海天精工 HTC150 II.glb",
    "src": "./assets/models/cnc-machines/69/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/69/preview.jpg?v=cnc-static-20261211",
    "size": 1433940,
    "builtin": true,
    "category": "卧式车床"
  },
  {
    "id": "cnc-machine-70",
    "group": "machines",
    "name": "海天精工 BF2040 II",
    "filename": "海天精工 BF2040 II.glb",
    "src": "./assets/models/cnc-machines/70/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/70/preview.jpg?v=cnc-static-20261211",
    "size": 2415196,
    "builtin": true,
    "category": "五轴加工中心",
    "description": "公开资料确认机型、龙门和双摆头结构；准确外罩未能核实，按同系列资料推定。"
  },
  {
    "id": "cnc-machine-71",
    "group": "machines",
    "name": "纽威数控 VM740HL",
    "filename": "纽威数控 VM740HL.glb",
    "src": "./assets/models/cnc-machines/71/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/71/preview.jpg?v=cnc-static-20261211",
    "size": 2126556,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-72",
    "group": "machines",
    "name": "纽威数控 VM450F",
    "filename": "纽威数控 VM450F.glb",
    "src": "./assets/models/cnc-machines/72/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/72/preview.jpg?v=cnc-static-20261211",
    "size": 2076840,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-73",
    "group": "machines",
    "name": "纽威数控 HM63TD",
    "filename": "纽威数控 HM63TD.glb",
    "src": "./assets/models/cnc-machines/73/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/73/preview.jpg?v=cnc-static-20261211",
    "size": 2401488,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-74",
    "group": "machines",
    "name": "纽威数控 NL251",
    "filename": "纽威数控 NL251.glb",
    "src": "./assets/models/cnc-machines/74/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/74/preview.jpg?v=cnc-static-20261211",
    "size": 1880484,
    "builtin": true,
    "category": "卧式车床"
  },
  {
    "id": "cnc-machine-75",
    "group": "machines",
    "name": "北京精雕 JDHGT600T",
    "filename": "北京精雕 JDHGT600T.glb",
    "src": "./assets/models/cnc-machines/75/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/75/preview.jpg?v=cnc-static-20261211",
    "size": 2259236,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-76",
    "group": "machines",
    "name": "北京精雕 JDMR600",
    "filename": "北京精雕 JDMR600.glb",
    "src": "./assets/models/cnc-machines/76/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/76/preview.jpg?v=cnc-static-20261211",
    "size": 3276748,
    "builtin": true,
    "category": "五轴加工中心"
  },
  {
    "id": "cnc-machine-77",
    "group": "machines",
    "name": "宝鸡机床 HMC630",
    "filename": "宝鸡机床 HMC630.glb",
    "src": "./assets/models/cnc-machines/77/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/77/preview.jpg?v=cnc-static-20261211",
    "size": 2996948,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-78",
    "group": "machines",
    "name": "宝鸡机床 FMC-400V",
    "filename": "宝鸡机床 FMC-400V.glb",
    "src": "./assets/models/cnc-machines/78/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/78/preview.jpg?v=cnc-static-20261211",
    "size": 2467412,
    "builtin": true,
    "category": "五轴加工中心",
    "description": "按 FMC-400V 官方规格建模；外罩参考同厂 FMC-600V，不能当作 400V 现车外观。"
  },
  {
    "id": "cnc-machine-79",
    "group": "machines",
    "name": "宝鸡机床 BHR700V",
    "filename": "宝鸡机床 BHR700V.glb",
    "src": "./assets/models/cnc-machines/79/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/79/preview.jpg?v=cnc-static-20261211",
    "size": 2026872,
    "builtin": true,
    "category": "车铣复合"
  },
  {
    "id": "cnc-machine-80",
    "group": "machines",
    "name": "宝鸡机床 BL25-HSY",
    "filename": "宝鸡机床 BL25-HSY.glb",
    "src": "./assets/models/cnc-machines/80/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/80/preview.jpg?v=cnc-static-20261211",
    "size": 1786784,
    "builtin": true,
    "category": "车铣复合"
  },
  {
    "id": "cnc-machine-81",
    "group": "machines",
    "name": "台群精机 T-500B",
    "filename": "台群精机 T-500B.glb",
    "src": "./assets/models/cnc-machines/81/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/81/preview.jpg?v=cnc-static-20261211",
    "size": 2355728,
    "builtin": true,
    "category": "钻攻中心"
  },
  {
    "id": "cnc-machine-82",
    "group": "machines",
    "name": "台群精机 T-V850M",
    "filename": "台群精机 T-V850M.glb",
    "src": "./assets/models/cnc-machines/82/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/82/preview.jpg?v=cnc-static-20261211",
    "size": 2293552,
    "builtin": true,
    "category": "三轴立加"
  },
  {
    "id": "cnc-machine-83",
    "group": "machines",
    "name": "创世纪 Q7",
    "filename": "创世纪 Q7.glb",
    "src": "./assets/models/cnc-machines/83/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/83/preview.jpg?v=cnc-static-20261211",
    "size": 1676036,
    "builtin": true,
    "category": "卧式加工中心"
  },
  {
    "id": "cnc-machine-84",
    "group": "machines",
    "name": "创世纪 G-R2560Z",
    "filename": "创世纪 G-R2560Z.glb",
    "src": "./assets/models/cnc-machines/84/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/84/preview.jpg?v=cnc-static-20261211",
    "size": 3231900,
    "builtin": true,
    "category": "龙门加工中心"
  },
  {
    "id": "cnc-machine-85",
    "group": "machines",
    "name": "西铁城 Cincom D25",
    "filename": "西铁城 Cincom D25.glb",
    "src": "./assets/models/cnc-machines/85/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/85/preview.jpg?v=cnc-static-20261211",
    "size": 1715076,
    "builtin": true,
    "category": "走心式车床"
  },
  {
    "id": "cnc-machine-86",
    "group": "machines",
    "name": "西铁城 Cincom M32",
    "filename": "西铁城 Cincom M32.glb",
    "src": "./assets/models/cnc-machines/86/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/86/preview.jpg?v=cnc-static-20261211",
    "size": 1634380,
    "builtin": true,
    "category": "走心式车床"
  },
  {
    "id": "cnc-machine-87",
    "group": "machines",
    "name": "津上 B0205-ⅤR",
    "filename": "津上 B0205-ⅤR.glb",
    "src": "./assets/models/cnc-machines/87/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/87/preview.jpg?v=cnc-static-20261211",
    "size": 1885660,
    "builtin": true,
    "category": "走心式车床"
  },
  {
    "id": "cnc-machine-88",
    "group": "machines",
    "name": "Star Micronics SR-20RIV",
    "filename": "Star Micronics SR-20RIV.glb",
    "src": "./assets/models/cnc-machines/88/model.glb?v=cnc-static-20261211",
    "thumbnail": "./assets/models/cnc-machines/88/preview.jpg?v=cnc-static-20261211",
    "size": 2028724,
    "builtin": true,
    "category": "走心式车床"
  }
];

;
/* src/features/layouts.js */
// src/features/layouts.js
/* Catalog PAGES is loaded from src/data/layouts.js. */
const DEVICES={web:['Web 管理端','1920 × 1080 · 列表管理 / 对象树与详情'],touch:['16:9 机旁触摸屏','1920 × 1080 · 扫码检测 / 双任务操作'],edge:['边缘侧设备','1024 × 768 · 刀具监控 / 报警履历'],pda:['PDA 手持扫码端','390 × 845 原稿 · 扫码表单 / 资源选择 / 任务列表'],visual:['可视化大屏端','1920 × 1080']};
const KINDS={system:['系统与身份','var(--system)'],nav:['导航与定位','var(--nav)'],filter:['筛选与识别','var(--filter)'],content:['业务内容','var(--content)'],action:['业务操作','var(--action)'],notice:['通知与状态反馈','var(--notice)'],safe:['系统安全区','var(--safe)']};
let device='web',pageIndex=1,selected=0,mode='annotated',webTheme='深色',expandedGroups=new Set();const $=id=>document.getElementById(id);const node=(tag,cls,text)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
for(const [key,value] of Object.entries(DEVICES)){let b=node('button','',key==='web'?'web端':key==='touch'?'16:9触摸屏':key==='edge'?'边缘设备':key==='pda'?'PDA 手持端':'可视化大屏端');b.onclick=()=>switchDevice(key);b.dataset.key=key;document.querySelector('.devices').append(b)}
let deviceTransitions=[],deviceGhost=null,deviceMirrors=[];
function clearDeviceTransition(){
 deviceTransitions.forEach(a=>a.cancel());deviceTransitions=[];
 if(deviceGhost){deviceGhost.remove();deviceGhost=null}
 deviceMirrors.forEach(m=>m.remove());deviceMirrors=[];
 $('previewStage').classList.toggle('device-switching',false);
}
function makeDeviceReflection(shell){
 if(typeof shell.cloneNode!=='function')return;
 const mirror=shell.cloneNode(true);mirror.removeAttribute('id');
 mirror.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
 mirror.querySelectorAll('.device-reflection').forEach(el=>el.remove());
 mirror.setAttribute('aria-hidden','true');mirror.inert=true;
 mirror.className=shell.className.replace('transition-ghost','')+' device-reflection';
 Object.assign(mirror.style,{position:'absolute',left:'0',top:'calc(100% + 8px)',width:'100%',maxWidth:'none',margin:'0',pointerEvents:'none',zIndex:'0'});
 shell.append(mirror);deviceMirrors.push(mirror);
}
function switchDevice(key){
 if(device===key)return;
 const keys=Object.keys(DEVICES),direction=keys.indexOf(key)>keys.indexOf(device)?1:-1;
 clearDeviceTransition();
 const reduced=typeof window!=='undefined'&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const shell=$('deviceShell'),stage=$('previewStage');
 let previous=null;
 if(!reduced&&typeof shell.animate==='function'&&typeof shell.cloneNode==='function'){
  const box=shell.getBoundingClientRect(),area=stage.getBoundingClientRect();
  previous=shell.cloneNode(true);previous.removeAttribute('id');
  previous.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
  previous.setAttribute('aria-hidden','true');previous.inert=true;
  previous.className+=' transition-ghost';
  Object.assign(previous.style,{position:'absolute',left:(box.left-area.left)+'px',top:(box.top-area.top)+'px',width:box.width+'px',maxWidth:'none',margin:'0',pointerEvents:'none',zIndex:'4'});
 }
 device=key;pageIndex=PAGES.findIndex(p=>p.group===key&&(key!=='web'||p.name===webTheme));selected=0;render();
 if(reduced||typeof shell.animate!=='function')return;
 stage.classList.toggle('device-switching',true);
 const distance=Math.min(560,(stage.clientWidth||904)*0.62),easing='cubic-bezier(0.22, 0.7, 0.16, 1)';
 const pose=(x,z,angle)=>'perspective(1400px) translate3d('+x+'px,0,'+z+'px) rotateY('+angle+'deg)';
 if(previous){
  stage.append(previous);deviceGhost=previous;makeDeviceReflection(previous);
  const outgoing=previous.animate([
   {transform:pose(0,0,0),opacity:1,offset:0},
   {transform:pose(-direction*distance*0.48,-140,direction*30),opacity:0.72,offset:0.48},
   {transform:pose(-direction*distance,-480,direction*66),opacity:0,offset:1}
  ],{duration:850,easing,fill:'forwards'});
  outgoing.onfinish=()=>{previous.remove();if(deviceGhost===previous)deviceGhost=null};
  deviceTransitions.push(outgoing);
 }
 makeDeviceReflection(shell);
 const incoming=shell.animate([
  {transform:pose(direction*distance,-480,-direction*66),opacity:0,offset:0},
  {transform:pose(direction*distance*0.32,-95,-direction*18),opacity:0.88,offset:0.52},
  {transform:pose(0,0,0),opacity:1,offset:1}
 ],{duration:1000,easing});
 incoming.onfinish=()=>{
  // A rapid device change may already have started a newer transition.
  if(!deviceTransitions.includes(incoming))return;
  deviceMirrors.forEach(m=>m.remove());deviceMirrors=[];
  stage.classList.toggle('device-switching',false);
 };
 deviceTransitions.push(incoming);
}

document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;renderMode()});
function renderMode(){$('previewStage').className='stage stage-'+PAGES[pageIndex].group;$('scanTrigger').setAttribute('aria-pressed','false');$('deviceShell').className='device-shell '+PAGES[pageIndex].group;$('frame').className='frame '+(PAGES[pageIndex].group==='pda'?'portrait ':'')+mode;document.querySelectorAll('[data-mode]').forEach(b=>{b.classList.toggle('active',b.dataset.mode===mode);b.setAttribute('aria-pressed',b.dataset.mode===mode)})}
function choose(i,interactive=false){const group=PAGES[pageIndex].regions[i].groupId;if(interactive&&group){if(expandedGroups.has(group))expandedGroups.delete(group);else expandedGroups.add(group);}selected=i;const p=PAGES[pageIndex],r=p.regions[i];$('regionName').textContent=String(i+1).padStart(2,'0')+' / '+r.name;$('desc').textContent=r.desc;$('rule').textContent=r.rule;$('metrics').replaceChildren();[['位置 X / Y',r.box[0]+' / '+r.box[1]],['尺寸 W × H',r.box[2]+' × '+r.box[3]]].forEach(([a,b])=>{let e=node('div','metric',a);e.append(node('strong','',b));$('metrics').append(e)});document.querySelectorAll('.region,.region-list button').forEach(b=>{const active=Number(b.dataset.index)===i;b.classList.toggle(b.classList.contains('region')?'selected':'active',active);b.setAttribute('aria-pressed',active);b.hidden=!!b.dataset.child&&!expandedGroups.has(b.dataset.child);if(b.dataset.expandable){const open=expandedGroups.has(b.dataset.expandable);b.setAttribute('aria-expanded',open);if(b.treeCaret)b.treeCaret.textContent=open?'▾':'▸'}});$('regions').className='regions'}
function render(){expandedGroups.clear();const p=PAGES[pageIndex];$('deviceTitle').textContent=DEVICES[device][0];$('deviceDesc').textContent=p.w+' × '+p.h;document.querySelectorAll('.devices button').forEach(b=>{b.classList.toggle('active',b.dataset.key===device);b.setAttribute('aria-pressed',b.dataset.key===device)});const tabs=document.querySelector('.tabs'),themes=$('themeSwitch');tabs.replaceChildren();themes.replaceChildren();tabs.hidden=device==='touch'||PAGES.filter(q=>q.group===device).length===1;themes.hidden=device!=='web';PAGES.forEach((q,i)=>{if(q.group!==device)return;if(device==='web'&&q.name==='浅色')return;let b=node('button',i===pageIndex?'active':'',device==='web'&&q.name==='深色'?'侧边导航 · 订单管理':q.name);b.setAttribute('aria-pressed',i===pageIndex);if(false){b.title=q.name;b.setAttribute('aria-label',q.name);b.innerHTML=q.name==='深色'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13a9 9 0 0 1-9.9-9.9A9 9 0 1 0 20.9 13Z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>'}b.onclick=()=>{pageIndex=i;if(device==='web'&&(q.name==='深色'||q.name==='浅色'))webTheme=q.name;selected=0;render()};tabs.append(b)});if(device==='web'){themes.hidden=p.name!=='浅色'&&p.name!=='深色';['浅色','深色'].forEach(label=>{const t=node('button',p.name===label?'active':'',label==='浅色'?'☀':'☾');t.title=label;t.setAttribute('aria-label',label);t.onclick=()=>{webTheme=label;pageIndex=PAGES.findIndex(q=>q.group==='web'&&q.name===label);selected=0;render()};themes.append(t)})}let live=document.getElementById('liveTemplate');if(live)live.remove();let launch=document.getElementById('openLiveTemplate');if(launch)launch.remove();$('source').hidden=!!p.url;if(p.url){live=document.createElement('iframe');live.id='liveTemplate';live.src=p.url;live.title=p.name;live.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';$('source').parentElement.append(live);launch=document.createElement('a');launch.id='openLiveTemplate';launch.href=p.url;launch.target='_blank';launch.rel='noopener';launch.textContent='打开交互模板 ↗';launch.style.cssText='display:inline-block;margin:12px 0;color:var(--ink);padding:10px 14px;border:1px solid var(--line);border-radius:4px';document.querySelector('.tabs').after(launch);}else $('source').src=p.img;$('source').alt=p.name+'原始设计稿';$('total').textContent=' / '+p.regions.length;$('regions').replaceChildren();$('regionList').replaceChildren();p.regions.forEach((r,i)=>{let b=node('button','region'+(r.parent?' region-parent':''));b.dataset.index=i;if(p.name==='混合导航'&&r.name==='内容区')b.className+=' label-top-left';b.dataset.child=r.childOf||'';b.dataset.expandable=r.groupId||'';b.title=r.name+'：'+r.desc;b.setAttribute('aria-label',r.name);b.style.setProperty('--c',KINDS[r.kind][1]);const[x,y,w,h]=r.box;Object.assign(b.style,{left:x/p.w*100+'%',top:y/p.h*100+'%',width:w/p.w*100+'%',height:h/p.h*100+'%'});b.append(node('span','',String(i+1).padStart(2,'0')+' '+r.name));b.onclick=()=>choose(i,true);$('regions').append(b);let item=node('button');item.dataset.index=i;item.dataset.child=r.childOf||'';item.dataset.expandable=r.groupId||'';if(r.childOf)item.className='tree-child';let dot=node('i','dot');dot.style.setProperty('--c',KINDS[r.kind][1]);item.append(dot,node('span','idx',String(i+1).padStart(2,'0')),document.createTextNode(r.name));if(r.groupId){item.treeCaret=node('span','tree-caret','▸');item.append(item.treeCaret)}item.onclick=()=>choose(i,true);$('regionList').append(item)});renderMode();choose(selected)}render();
$('scanTrigger').onclick=()=>{const shell=$('deviceShell');const on=!shell.classList.contains('scanning');shell.classList.toggle('scanning',on);$('scanTrigger').setAttribute('aria-pressed',on)};

;
/* src/core/navigation.js */
// src/core/navigation.js
const DOC_VIEWS={
 foundation:{title:'UI 基础规范',kicker:'UI STANDARD / FOUNDATION',desc:'统一视觉基础与设计变量；组件、数据图表和页面模板都从这里引用。',tabs:[['color','颜色与主题'],['type','字体排版'],['layout','栅格与间距'],['icon','图标与阴影']],tags:['品牌色','浅色 / 深色','基础变量']},
 components:{title:'组件规范',kicker:'UI STANDARD / COMPONENTS',desc:'按组件职责浏览规范，检查默认、选中、禁用及反馈状态。',tabs:[['navigation','导航'],['form','表单输入'],['data','数据展示'],['feedback','反馈与弹层']],tags:['组件状态','浅色 / 深色','使用场景']},
 dataviz:{title:'数据可视化',kicker:'UI STANDARD / DATA VISUALIZATION',desc:'让颜色、图表类型与信息层级共同表达数据含义，避免只用颜色传达状态。',tabs:[['palette','图表色板'],['trend','趋势与对比'],['screen','大屏信息层级']],tags:['图表色板','指标','时间轴']},
 ux:{title:'UX 体验规范',kicker:'UX STANDARD / INTERACTION',desc:'定义用户如何找到目标、完成操作并理解系统结果。',tabs:[['navigation','导航与信息架构'],['task','任务流程'],['feedback','反馈与异常'],['touch','扫码与触控']],tags:['流程','操作反馈','终端适配']},
 templates:{title:'页面模板',kicker:'PAGE PATTERNS / TEMPLATES',desc:'从业务任务出发选择页面结构，再组合规范组件与交互模式。',tabs:[['admin','管理工作台'],['operation','现场任务'],['dashboard','可视化大屏']],tags:['页面组合','业务场景','多端适配']},
 resources:{title:'设计资源与维护',kicker:'DESIGN ASSETS / MAINTENANCE',desc:'记录资源文件、适用范围、维护状态和来源，让规范可追踪、可更新。',tabs:[['files','资源目录'],['workflow','维护方式']],tags:['设计文件','图标与插画','更新记录']}
};
let activeDoc='foundation',activeTopic='color',componentTheme='dark',componentCategory='navigation';
const DOC_HTML={
 'foundation:color':`<h2 class="doc-section-title">颜色系统</h2><p class="doc-section-desc">深色主题沿用中性深灰阶，品牌黄聚焦主要操作与选中状态；浅色背景上的品牌文字使用深金色。</p><div class="spec-grid"><article class="spec-card"><div class="eyebrow">BRAND / 品牌主色</div><h3>品牌色与语义状态</h3><div class="color-swatches"><div class="color-chip" style="background:#ffd702;color:rgba(0,0,0,0.9)"><span>品牌黄</span><span>#FFD702</span></div><div class="color-chip" style="background:#5ec41a;color:rgba(0,0,0,0.9)"><span>成功</span><span>#5EC41A</span></div><div class="color-chip" style="background:#fa9f16;color:rgba(0,0,0,0.9)"><span>警告</span><span>#FA9F16</span></div><div class="color-chip" style="background:#ff4530;color:rgba(255,255,255,0.9)"><span>错误</span><span>#FF4530</span></div><div class="color-chip" style="background:#01a2f9;color:rgba(0,0,0,0.9)"><span>信息</span><span>#01A2F9</span></div></div><p>黄色底面使用黑色文字。成功、警告、错误和信息状态应配合标签或图标。</p></article><article class="spec-card"><div class="eyebrow">NEUTRAL / 深色界面</div><h3>中性色层级</h3><p>页面、容器、悬浮层、选中态与分割线由同一灰阶建立层次。</p><div class="neutral-scale"><i style="background:#181818"></i><i style="background:#242424"></i><i style="background:#2c2c2c"></i><i style="background:#383838"></i><i style="background:#4b4b4b"></i><i style="background:#5e5e5e"></i></div><p>#181818 页面　#242424 容器　#383838 选中　#4B4B4B 分割</p></article><article class="spec-card"><div class="eyebrow">LIGHT THEME / 浅色文字映射</div><h3>浅色背景上的品牌强调</h3><p style="color:#b38c00">链接与强调文字使用 #B38C00</p><p>常规文字保持中性色；黄色用于操作底色，不用于白底文字。</p><div class="demo-row" style="background:#ffffff;color:rgba(0,0,0,0.9)"><span>白色容器示例</span><button class="demo-control demo-primary">主要操作</button></div></article></div>`,
 'foundation:type':`<h2 class="doc-section-title">字体与信息层级</h2><p class="doc-section-desc">优先使用清晰的中文无衬线字体；字号、字重和行高共同表达层级。</p><div class="spec-grid"><article class="spec-card"><div class="type-sample"><span>标题 / 24</span><strong style="font-size:24px">设备运行概览</strong></div><div class="type-sample"><span>区块 / 16</span><strong style="font-size:16px">生产订单</strong></div><div class="type-sample"><span>正文 / 14</span><strong style="font-size:14px">展示当前生产计划与执行状态</strong></div><div class="type-sample"><span>辅助 / 12</span><strong style="font-size:12px;color:var(--muted)">更新时间 2026-11-04 12:10</strong></div></article><article class="spec-card"><h3>使用建议</h3><p>页面标题负责定位，区块标题负责分组，正文承载说明与数据。</p><p>表格与密集设备界面可以收紧字号，但需保留行高和列间距，避免连续使用多个相同字重。</p></article></div>`,
 'foundation:layout':`<h2 class="doc-section-title">栅格与间距</h2><p class="doc-section-desc">桌面管理端采用12列布局作为页面组织参考；窄屏按内容优先级重排，不机械缩放。</p><div class="spec-grid"><article class="spec-card"><h3>12列页面栅格</h3><div class="grid-demo">${'<i></i>'.repeat(12)}</div><p>用列宽与统一间距控制内容对齐，筛选区、图表和列表保持共同边界。</p></article><article class="spec-card"><h3>间距刻度</h3><div class="spacing-bars"><div class="spacing-item">4 <i style="width:4px"></i></div><div class="spacing-item">8 <i style="width:8px"></i></div><div class="spacing-item">12 <i style="width:12px"></i></div><div class="spacing-item">16 <i style="width:16px"></i></div><div class="spacing-item">24 <i style="width:24px"></i></div><div class="spacing-item">32 <i style="width:32px"></i></div></div></article><article class="spec-card"><h3>布局检查</h3><p>对齐页面标题、筛选控件、卡片和表格边界。</p><p>为高频操作留出稳定位置；小屏优先保留任务内容与提交操作。</p></article></div>`,
 'foundation:icon':`<h2 class="doc-section-title">图标、插画与阴影</h2><p class="doc-section-desc">图标采用统一线宽和尺寸；插画用于空状态、识别和教学，不替代关键文案。</p><div class="spec-grid"><article class="spec-card"><h3>图标规则</h3><p style="font-size:23px;letter-spacing:12px">⌕　⌂　⚙　＋　↗</p><p>保持轮廓简洁、视觉重心一致。状态图标配合文字或形状标识。</p></article><article class="spec-card"><h3>空状态插画</h3><div style="height:100px;display:grid;place-items:center;color:var(--muted);border:1px dashed var(--border);margin:12px 0">暂无待处理任务</div><p>说明当前状态，并提供下一步操作或数据恢复路径。</p></article><article class="spec-card"><h3>层级表达</h3><p>优先用背景阶、边框和留白区分层级。阴影只用于明确浮层关系，并遵循对应端的实现变量。</p></article></div>`,
 'components:navigation':`<h2 class="doc-section-title">导航组件</h2><p class="doc-section-desc">页面入口按业务层级组织；当前项应清晰可见，导航切换不应破坏工作上下文。</p><div class="component-show"></div>`,
 'components:form':`<h2 class="doc-section-title">表单与输入</h2><p class="doc-section-desc">说明字段用途、必填条件和校验时机；批量操作应展示影响范围。</p><div class="component-show"></div>`,
 'components:data':`<h2 class="doc-section-title">数据展示组件</h2><p class="doc-section-desc">表格、标签、进度与树形选择均需定义信息密度和状态表达。</p><div class="component-show"></div>`,
 'components:feedback':`<h2 class="doc-section-title">反馈与浮层</h2><p class="doc-section-desc">操作后给出及时结果；对不可逆或影响范围大的操作提供确认与恢复信息。</p><div class="component-show"></div>`,
 'dataviz:palette':`<h2 class="doc-section-title">图表颜色</h2><p class="doc-section-desc">同一颜色在同一图表内保持同一语义；多序列图表先控制颜色数量，再用形状、线型与标签辅助识别。</p><div class="spec-grid"><article class="spec-card"><div class="eyebrow">SEQUENTIAL / 连续数据</div><h3>单指标强调</h3><div class="chart-bars">${[38,56,46,73,64,90,76,100].map(x=>`<i style="height:${x}%"></i>`).join('')}</div><p>品牌黄适合突出当前值或关键区间，避免整张图同时高亮。</p></article><article class="spec-card"><div class="eyebrow">STATUS / 状态</div><h3>设备状态语义</h3><div class="chart-legend"><span><i style="--swatch:#5ec41a"></i>运行</span><span><i style="--swatch:#fa9f16"></i>待机</span><span><i style="--swatch:#ff4530"></i>报警</span><span><i style="--swatch:#777777"></i>停机</span></div><p>状态色跨页面一致，并提供图例和状态文字。</p></article><article class="spec-card"><div class="eyebrow">MULTI SERIES / 多序列</div><h3>分类对比</h3><div class="chart-legend"><span><i style="--swatch:#ffd702"></i>计划</span><span><i style="--swatch:#01a2f9"></i>实际</span><span><i style="--swatch:#5ec41a"></i>达成</span></div><p>颜色区分有限序列；类别增加时使用图例筛选或直接标注。</p></article></div>`,
 'dataviz:trend':`<h2 class="doc-section-title">趋势、对比与状态时间轴</h2><p class="doc-section-desc">按分析问题选择图表：变化用趋势，构成用比例，对比用条形，过程用时间轴。</p><div class="spec-grid"><article class="spec-card"><h3>趋势</h3><p>时间按顺序排列，标出单位与采样区间；对关键异常提供定位和详情。</p></article><article class="spec-card"><h3>对比</h3><p>统一量纲和基线；差异突出但不夸大变化幅度。</p></article><article class="spec-card"><h3>状态时间轴</h3><p>颜色、状态图例和时间刻度成组展示；支持查看设备、时间段与异常说明。</p></article></div>`,
 'dataviz:screen':`<h2 class="doc-section-title">可视化大屏层级</h2><p class="doc-section-desc">先让远距离观看者识别全局状态，再逐步查看产线、设备与告警详情。</p><div class="ux-flow"><div class="ux-step"><b>01 / OVERVIEW</b><h3>全局概况</h3><p>标题、时间、总体产能与整体运行状态。</p></div><div class="ux-step"><b>02 / LINE</b><h3>产线监控</h3><p>以空间布局承载生产线和设备状态。</p></div><div class="ux-step"><b>03 / METRIC</b><h3>指标趋势</h3><p>产量、利用率、完成率等随时间变化。</p></div><div class="ux-step"><b>04 / ALERT</b><h3>异常提醒</h3><p>重要告警清晰排序，避免装饰动画干扰。</p></div></div>`,
 'ux:navigation':`<h2 class="doc-section-title">导航与信息架构</h2><p class="doc-section-desc">顶层导航切换业务域，侧边导航定位域内任务；当前层级和返回路径始终清晰。</p><div class="ux-flow"><div class="ux-step"><b>01</b><h3>识别当前位置</h3><p>显示当前业务域、页面名称与必要的层级路径。</p></div><div class="ux-step"><b>02</b><h3>选择任务入口</h3><p>导航标签使用用户熟悉的业务词汇，并按任务频率组织。</p></div><div class="ux-step"><b>03</b><h3>进入页面</h3><p>切换后保留必要的筛选条件和上下文。</p></div><div class="ux-step"><b>04</b><h3>明确状态</h3><p>当前项、加载中和不可用入口有清楚区别。</p></div></div>`,
 'ux:task':`<h2 class="doc-section-title">任务与表单流程</h2><p class="doc-section-desc">将复杂业务拆成可识别的步骤，输入、校验、确认和提交形成闭环。</p><div class="ux-checklist"><div class="ux-check">输入与默认值<small>优先提供上下文默认值；未知内容不要伪装成已确认数据。</small></div><div class="ux-check">校验时机<small>字段级提示具体指出问题和修复方式，避免只显示“提交失败”。</small></div><div class="ux-check">批量操作<small>执行前说明数量、对象范围和影响；完成后汇报成功与失败条目。</small></div><div class="ux-check">危险操作<small>提供明确确认、结果说明和可行的撤销路径。</small></div></div>`,
 'ux:feedback':`<h2 class="doc-section-title">状态反馈与异常恢复</h2><p class="doc-section-desc">反馈应回答：发生了什么、影响哪些对象、用户可以做什么。</p><div class="spec-grid"><article class="spec-card"><h3>加载与空状态</h3><p>加载时保持页面结构稳定；空状态解释原因并提供创建、筛选或重试入口。</p></article><article class="spec-card"><h3>成功与失败</h3><p>成功反馈简洁；失败说明具体字段、对象或可恢复步骤。</p></article><article class="spec-card"><h3>通知与告警</h3><p>区分需要立即处理的告警和普通状态消息；避免重复通知。</p></article></div>`,
 'ux:touch':`<h2 class="doc-section-title">扫码与触控设备</h2><p class="doc-section-desc">现场操作适配戴手套、单手持握、设备距离和扫码输入等实际约束。</p><div class="ux-checklist"><div class="ux-check">扫码入口<small>明确扫码键位置、当前扫描状态和取消方式。</small></div><div class="ux-check">扫码结果<small>结果自动填入对应字段，并告知识别成功或失败。</small></div><div class="ux-check">触控目标<small>关键按钮尺寸和间距适合现场快速点按。</small></div><div class="ux-check">底部操作<small>主要提交操作固定在易触达位置，并区分禁用和可提交状态。</small></div></div>`,
 'templates:admin':`<h2 class="doc-section-title">管理工作台模板</h2><p class="doc-section-desc">用于日常查看、搜索、筛选、维护对象和处理订单的桌面工作台。</p><div class="ux-flow"><div class="ux-step"><b>01</b><h3>导航与身份</h3><p>全局通知、业务导航、侧边任务入口。</p></div><div class="ux-step"><b>02</b><h3>筛选条件</h3><p>常用条件优先，保留重置与查询。</p></div><div class="ux-step"><b>03</b><h3>数据列表</h3><p>列信息可比较，行内操作靠近对象。</p></div><div class="ux-step"><b>04</b><h3>对象详情</h3><p>复杂属性按任务分组展开。</p></div></div>`,
 'templates:operation':`<h2 class="doc-section-title">现场任务模板</h2><p class="doc-section-desc">适用于触摸屏、PDA 与边缘设备上的检测、扫码、设备监控和任务提交。</p><div class="template-list"><button class="template-row" data-jump="touch"><span class="template-glyph">▤</span><span><b>16:9 触摸屏</b><small>扫码检测 / 双任务操作</small></span><span class="arrow">→</span></button><button class="template-row" data-jump="edge"><span class="template-glyph">▣</span><span><b>边缘设备</b><small>刀具监控 / 设备连接状态</small></span><span class="arrow">→</span></button><button class="template-row" data-jump="pda"><span class="template-glyph">▯</span><span><b>PDA 手持端</b><small>扫码录入 / 底部提交</small></span><span class="arrow">→</span></button></div>`,
 'templates:dashboard':`<h2 class="doc-section-title">可视化大屏模板</h2><p class="doc-section-desc">将设备状态、产能、趋势与告警组合为面向远距离观看的生产概览。</p><div class="template-list"><button class="template-row" data-jump="visual"><span class="template-glyph">▦</span><span><b>基础版标准大屏</b><small>设备监控 / 产能统计 / 状态演变图</small></span><span class="arrow">→</span></button></div>`,
 'resources:files':`<h2 class="doc-section-title">资源目录</h2><p class="doc-section-desc">将规范源文件、演示稿和开发引用分开登记，补齐负责人、版本、许可和更新时间后再对外发布。</p><div class="resource-row"><div><b>多端布局交互模板</b><p>离线 HTML；包含设备图、区域标注与交互示例。</p></div><span class="status-label">当前项目文件</span></div><div class="resource-row"><div><b>品牌色板与主题映射</b><p>浅深主题、中性色、状态色与组件使用规则。</p></div><span class="status-label">待整理源文件</span></div><div class="resource-row"><div><b>组件与图标资源</b><p>登记设计源文件与对应开发资源链接。</p></div><span class="status-label">待补充</span></div>`,
 'resources:workflow':`<h2 class="doc-section-title">规范维护方式</h2><p class="doc-section-desc">规范的新增和修改留下变更原因、影响范围和确认状态。</p><div class="ux-flow"><div class="ux-step"><b>01 / PROPOSE</b><h3>提出变更</h3><p>记录问题、使用场景和涉及页面。</p></div><div class="ux-step"><b>02 / REVIEW</b><h3>评审规则</h3><p>核对品牌、组件、终端适配与可访问反馈。</p></div><div class="ux-step"><b>03 / UPDATE</b><h3>更新示例</h3><p>同步设计源文件、说明、状态和开发变量。</p></div><div class="ux-step"><b>04 / RELEASE</b><h3>发布版本</h3><p>记录版本、日期、责任人和兼容说明。</p></div></div>`
};
const COMPONENTS={
 navigation:['顶部导航','侧边导航','标签页','面包屑','分页'],form:['按钮','输入框','单选与复选','下拉选择','树选择','日期选择','开关','滑块'],data:['表格','标签','步骤条','进度','数据卡片','树形列表'],feedback:['通知','消息','警告提示','气泡确认','弹窗','抽屉','加载']
};
function renderComponent(){const host=document.querySelector('.component-show');if(!host)return;const cats=COMPONENTS[componentCategory],title=cats[0];host.innerHTML=`<div class="component-shell"><nav class="component-categories">${Object.entries(COMPONENTS).map(([k,v])=>`<button data-component-cat="${k}" class="${k===componentCategory?'active':''}">${({navigation:'导航',form:'表单输入',data:'数据展示',feedback:'反馈与弹层'})[k]}</button>`).join('')}</nav><div class="component-preview" data-theme="${componentTheme}"><div class="component-preview-head"><div><h3>${title}</h3><span class="demo-subtle">默认 / 悬停 / 禁用 / 选中</span></div><div class="doc-tabs"><button data-component-theme="dark" class="${componentTheme==='dark'?'active':''}">深色</button><button data-component-theme="light" class="${componentTheme==='light'?'active':''}">浅色</button></div></div><div class="demo-row"><button class="demo-control demo-primary">主要操作</button><button class="demo-control">次要操作</button><button class="demo-control">描边按钮</button><span class="demo-link">文字操作</span><span class="demo-pill good">运行中</span></div><div class="demo-row"><span class="demo-control">搜索条件　⌕</span><span class="demo-control">请选择　⌄</span><span class="demo-control">已选择项目　×</span><label class="demo-subtle"><input type="checkbox" checked> 启用状态</label></div><table class="demo-table"><thead><tr><th>对象名称</th><th>当前状态</th><th>完成进度</th><th>操作</th></tr></thead><tbody><tr><td>生产任务 A</td><td><span class="demo-pill good">运行中</span></td><td>72%</td><td class="demo-link">查看详情</td></tr><tr><td>生产任务 B</td><td><span class="demo-pill">待处理</span></td><td>—</td><td class="demo-link">查看详情</td></tr></tbody></table><p class="demo-subtle" style="margin-top:16px">示例组件用于展示规范结构，具体字段与业务规则由页面场景决定。</p></div></div>`;host.querySelectorAll('[data-component-cat]').forEach(b=>b.onclick=()=>{componentCategory=b.dataset.componentCat;renderComponent()});host.querySelectorAll('[data-component-theme]').forEach(b=>b.onclick=()=>{componentTheme=b.dataset.componentTheme;renderComponent()})}
function drawDoc(route,topic){document.getElementById("standardRoute").classList.toggle("model-library-page",route==="models");activeDoc=route;activeTopic=topic;const data=DOC_VIEWS[route];$('docKicker').textContent=data.kicker;$('docTitle').textContent=data.title;$('docDescription').textContent=data.desc;$('docTags').innerHTML=data.tags.map(t=>`<span class="doc-tag">${t}</span>`).join('');$('docTabs').innerHTML=data.tabs.map(([id,label])=>`<button data-doc-topic="${id}" class="${id===topic?'active':''}">${label}</button>`).join('');$('docTabs').querySelectorAll('button').forEach(b=>b.onclick=()=>drawDoc(route,b.dataset.docTopic));$('docContent').innerHTML=DOC_HTML[route+':'+topic]||'';if(route==='components')renderComponent();$('docContent').querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>jumpLayout(b.dataset.jump))}
function jumpLayout(key){device=key;const targets={web:'混合导航',touch:'测量室 · 工件检测',edge:'顶部导航',pda:'采购入库',visual:'基础版标准大屏'};pageIndex=PAGES.findIndex(p=>p.group===key&&p.name===targets[key]);if(pageIndex<0)pageIndex=PAGES.findIndex(p=>p.group===key);selected=0;render();showRoute('layout')}
function showRoute(route,topic){const docRoutes=['foundation','components','dataviz','ux','templates','resources'];document.querySelectorAll('.app-route').forEach(el=>el.hidden=true);document.getElementById(route==='overview'?'overviewRoute':route==='layout'?'layoutRoute':'standardRoute').hidden=false;document.querySelectorAll('[data-route]').forEach(b=>{const active=b.dataset.route===route;b.classList.toggle('active',active);b.setAttribute('aria-current',active?'page':'false')});const primary=route==='foundation'||route==='components'||route==='dataviz'?'foundation':route==='ux'?'ux':route==='templates'||route==='layout'?'templates':route==='resources'?'resources':'overview';document.querySelectorAll('.primary-nav [data-route]').forEach(b=>b.classList.toggle('active',b.dataset.route===primary));if(docRoutes.includes(route)){const initial=topic||DOC_VIEWS[route].tabs[0][0];drawDoc(route,initial)}}
document.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>showRoute(b.dataset.route,b.dataset.topic)));
document.querySelectorAll('.module-card').forEach(b=>b.addEventListener('click',()=>showRoute(b.dataset.route)));

;
/* src/features/icons.js */
// src/features/icons.js
/* Catalog ICON_LIBRARY is loaded from src/data/icons.js. */
DOC_VIEWS.icons={title:'图标库',kicker:'UI STANDARD / ICON LIBRARY',desc:'来自你的 Figma 图标库，按使用场景分类。支持中文名称和原始名称搜索，点击图标下载 SVG。',tabs:[['all','全部'],...Array.from(new Set(ICON_LIBRARY.map(x=>x.category))).map(x=>[x,x])],tags:['原始 SVG','192 个图标','分类检索']};
for(const [id] of DOC_VIEWS.icons.tabs)DOC_HTML['icons:'+id]='<div class="icon-tools"><input id="iconSearch" class="icon-search" type="search" placeholder="搜索中文或原始名称，如 扫码、设备、scan" aria-label="搜索图标"><span class="demo-subtle" id="iconCount"></span></div><div class="icon-grid" id="iconGrid"></div>';
const ICON_ZH={explore:'探索',overview:'概览',kucun:'库存',sync:'同步',scan:'扫码',user:'用户',copy:'复制',close:'关闭',check:'确认',add:'添加',one:'单项',work:'工作',center:'中心',equipment:'设备',production:'生产',line:'产线',wulianpeizhi:'物联配置',equ:'设备',shengchanguanli:'生产管理',jiankong:'监控',download:'下载',remind:'提醒',drag:'拖拽',tool:'工具',branches:'分支',lock:'锁定',delete:'删除',stock:'库存',craft:'工艺',iot:'物联网',service:'服务',enterprise:'企业',area:'区域',material:'物料',clamp:'夹具',forbid:'禁止',attention:'注意',transform:'转换',history:'历史',local:'定位',card:'卡片',two:'双',upload:'上传',site:'站点',semi:'半',finished:'完成',version:'版本',fault:'故障',recording:'记录',routine:'常规',detection:'检测',process:'流程',plane:'平面',group:'分组',link:'连接',interrupt:'中断',import:'导入',export:'导出',mill:'加工',other:'其他',ungroup:'取消分组',screen:'屏幕',quality:'质量',right:'正确',wrong:'错误',hand:'手势',refresh:'刷新',search:'搜索',filter:'筛选',square:'方形',triangle:'三角形',cleaner:'清理',setting:'设置',tray:'托盘',program:'程序',repairs:'维修',point:'点位',unit:'单元',help:'帮助',down:'向下',up:'向上',left:'向左',list:'列表',grid:'网格',adjust:'调整',calendar:'日历',success:'成功',correct:'正确',liuchengsheji:'流程设计',menu:'菜单',fold:'折叠',trending:'趋势',double:'双向',auto:'自动',worker:'人员',redo:'重做',change:'切换',gerenbangong:'个人办公',liuchengguanli:'流程管理',time:'时间',huoqu:'获取',off:'退出',full:'全屏',volume:'音量',mute:'静音',sun:'亮色',dark:'深色',clear:'清除',pause:'暂停',permissions:'权限',translate:'翻译',form:'表单',zaixiankaifa:'在线开发',biaodansheji:'表单设计',baobiaosheji:'报表设计',zhushuju:'主数据',xiaoxi:'消息',xitongjiankong:'系统监控',xitongguanli:'系统管理',load:'加载',analysis:'分析',kanban:'看板',supervisory:'监管',product:'产品',alarm:'报警',extend:'扩展',run:'运行',bulkexport:'批量导出',inspection:'巡检',data:'数据',checklist:'检查清单',folder:'文件夹',keep:'维护',abnormal:'异常',agv:'自动导引车',recover:'恢复',yemiansheji:'页面设计',hourglass:'等待',leisure:'空闲',music:'音乐',rhythm:'节奏',home:'首页',more:'更多',detail:'详情',xinzhou:'新轴',order:'订单',completion:'完成',status:'状态',selection:'选择',target:'目标',transport:'运输',collection:'收藏',uncollection:'取消收藏',file:'文件',examine:'审核',theme:'主题',edit:'编辑',world:'全球',drawings:'图纸',technology:'技术',ordering:'订购',promotion:'推广',dispatch:'派工',receive:'接收',sound:'声音',赞:'赞',踩:'踩',指出:'指出',pointout:'指出',taskover:'任务结束',taskcancelled:'任务取消',注释:'注释',factory:'工厂',qianduananli:'前端案例',fravolume:'音量',noticeme:'提醒',gap:'间隔',gapanalysis:'间隔分析',relieve:'解除',shift:'班次',switch:'切换',switching:'切换',done:'完成',frame:'画框'};
function iconChineseName(name){if(/[\u3400-\u9fff]/.test(name))return name.replace(/^icon-/, '');let key=name.replace(/^icon-/, '').replace(/\s+\d+.*$/, '').replace(/\s+/g,'-');if(ICON_ZH[key])return ICON_ZH[key];if(key==='0i-F Plus STEP2')return '0i-F Plus 第二阶段';const words=key.replace(/([a-z])([A-Z])/g,'$1-$2').split(/[-_ ]+/).filter(Boolean);const translated=words.map(w=>ICON_ZH[w]||ICON_ZH[w.toLowerCase()]).filter(Boolean);return translated.length?translated.join(''):'功能图标'}
const drawDocBeforeIcons=drawDoc;drawDoc=function(route,topic){drawDocBeforeIcons(route,topic);if(route==='icons'){const update=()=>{const q=$('iconSearch').value.toLowerCase();const found=ICON_LIBRARY.filter(x=>(topic==='all'||x.category===topic)&&(x.name.toLowerCase().includes(q)||iconChineseName(x.name).toLowerCase().includes(q)));$('iconCount').textContent=found.length+' 个图标 · 点击下载 SVG';$('iconGrid').innerHTML=found.map(x=>'<a class="icon-tile" href="'+x.src+'" download="'+x.name+'.svg" title="'+iconChineseName(x.name)+' · '+x.name+'"><img src="'+x.src+'" alt=""><span class="icon-tile-zh">'+iconChineseName(x.name)+'</span><small>'+x.name+'</small></a>').join('')};$('iconSearch').oninput=update;update()}};
const showRouteBeforeIcons=showRoute;showRoute=function(route,topic){if(route!=='icons')return showRouteBeforeIcons(route,topic);document.querySelectorAll('.app-route').forEach(el=>el.hidden=el.id!=='standardRoute');document.querySelectorAll('[data-route]').forEach(b=>b.classList.toggle('active',b.dataset.route==='icons'));drawDoc('icons',topic||'all')};

;
/* src/features/spec-navigation-legacy.js */
// src/features/spec-navigation-legacy.js
const SPEC_SOURCE='#';
const SPEC_MENU=[['基础',['Button 按钮','Link 链接','Typography 排版']],['布局',['Divider 分割线','Grid 栅格','Layout 布局','Space 间距']],['导航',['Affix 固钉','Anchor 锚点','BackTop 回到顶部','Breadcrumb 面包屑','Dropdown 下拉菜单','Menu 导航菜单','Pagination 分页','Steps 步骤条','StickyTool 侧边栏']]];
function buildSpecSidebar(route){const side=document.querySelector('.app-sidebar');side.replaceChildren();const caption=document.createElement('div');caption.className='sidebar-caption';caption.textContent=route==='ux'?'UX / 体验规范':'UI / 组件规范';side.append(caption);SPEC_MENU.forEach(([group,items])=>{const label=document.createElement('div');label.className='sidebar-group';label.textContent=group;side.append(label);items.forEach(name=>{const b=document.createElement('button');b.className='sidebar-link';b.textContent=name;b.onclick=()=>openSpec(name,route);side.append(b)})})}
function openSpec(name,domain='foundation'){
 if(name==='Icon 图标'){showRoute('icons');return}
 document.querySelectorAll('.app-route').forEach(el=>el.hidden=el.id!=='standardRoute');$('docKicker').textContent=domain==='ux'?'UX STANDARD / EXPERIENCE':'UI STANDARD / COMPONENT';$('docTitle').textContent=name;$('docDescription').textContent='Web 设计规范 v3.0 · '+name;$('docTags').innerHTML='<span class="doc-tag">规范源文件已关联</span>';$('docTabs').innerHTML='';
 const key=name.split(' ')[0];const mapping={Typography:'foundation:type',Grid:'foundation:layout',Space:'foundation:layout',Layout:'foundation:layout',Button:'components:form',Menu:'ux:navigation',Steps:'ux:task'};
 $('docContent').innerHTML=(DOC_HTML[mapping[key]]||'<h2 class="doc-section-title">'+name+'规范</h2><p class="doc-section-desc">通过下方源文件查看该组件的完整设计说明与浅深主题示例。</p>')+'<p><a class="spec-source" href="'+SPEC_SOURCE+'" target="_blank" rel="noopener">打开 Figma 规范源文件 ↗</a></p>';
 if(key==='Button'){$('docContent').innerHTML='<h2 class="doc-section-title">按钮类型、状态与尺寸</h2><p class="doc-section-desc">基础按钮、图标按钮；默认、悬停、点击和禁用状态。</p><div class="demo-row"><button class="demo-control demo-primary">搜索</button><button class="demo-control">次要按钮</button><button class="demo-control" disabled>禁用</button></div><div class="spec-grid"><article class="spec-card"><h3>按钮尺寸</h3><p>小按钮 64 × 26 / 标准按钮 88 × 32 / 大按钮 104 × 40</p></article><article class="spec-card"><h3>文字</h3><p>常规 14px / 行高 22px；小号 12px / 行高 20px。</p></article></div><p><a class="spec-source" href="'+SPEC_SOURCE.replace('229-2','2757-1979')+'" target="_blank" rel="noopener">打开按钮设计规范 ↗</a></p>'}
 document.querySelectorAll('.app-sidebar button').forEach(b=>b.classList.toggle('active',b.textContent===name));
}
for(const [id,title,desc] of [['models','3D 模型库','集中管理产线、机床、设备与工装模型。'],['logos','FX Logo 库','集中管理 FX 品牌标志与不同场景的使用版本。']]){DOC_VIEWS[id]={title,kicker:'DESIGN ASSETS / LIBRARY',desc,tabs:[['all','资源目录']],tags:['资产库']};DOC_HTML[id+':all']='<div class="library-empty">'+title+'<br><small>尚未添加资源文件</small></div>'}

;
/* src/features/model-preview-legacy.js */
// src/features/model-preview-legacy.js
DOC_VIEWS.models={title:'3D 模型库',kicker:'DESIGN ASSETS / 3D MODEL LIBRARY',desc:'浏览设备三维模型，可在页面中旋转、缩放并检查模型外观。',tabs:[['all','模型目录']],tags:['1 个模型','GLB 格式','在线预览']};
DOC_HTML['models:all']=`<div class="model-library"><section class="model-preview-card"><header class="model-preview-head"><h2>张煤机</h2><span class="model-type-tag">GLB · 3D MODEL</span></header><div class="model-viewer-stage"><model-viewer id="machineModel" src="./assets/models/%E5%BC%A0%E7%85%A4%E6%9C%BA.glb" alt="张煤机三维模型" camera-controls auto-rotate auto-rotate-delay="1200" rotation-per-second="18deg" shadow-intensity="1.2" exposure="1" environment-image="neutral" interaction-prompt="auto" camera-orbit="35deg 65deg 105%" touch-action="pan-y"></model-viewer><div class="model-viewer-status" id="machineModelStatus" aria-live="polite">正在加载张煤机模型…</div></div><div class="model-actions"><button id="modelRotate" type="button">暂停旋转</button><button id="modelReset" type="button">重置视角</button><button id="modelFullscreen" type="button">全屏预览</button><a href="./assets/models/%E5%BC%A0%E7%85%A4%E6%9C%BA.glb" download="张煤机.glb">下载模型</a></div></section><aside class="model-info-card"><h2>模型信息</h2><dl><dt>名称</dt><dd>张煤机</dd><dt>文件格式</dt><dd>GLB</dd><dt>文件大小</dt><dd>约 6 MB</dd><dt>交互方式</dt><dd>拖动旋转 · 滚轮缩放</dd></dl><p class="model-help"><b>在线预览</b><br>拖动模型查看不同角度，滚动鼠标滚轮或触控板缩放。首次载入需要联网加载 3D 查看器。</p></aside></div>`;
const drawDocBeforeModels=drawDoc;drawDoc=function(route,topic){drawDocBeforeModels(route,topic);if(route==='models')mountMachineModel()};
function mountMachineModel(){const viewer=document.getElementById('machineModel');if(!viewer||viewer.dataset.bound)return;viewer.dataset.bound='1';const status=document.getElementById('machineModelStatus');viewer.addEventListener('load',()=>{status.hidden=true},{once:true});viewer.addEventListener('error',()=>{status.textContent='模型载入失败，请确认模型文件可访问且查看器脚本已加载。';status.classList.add('error')});const rotate=document.getElementById('modelRotate');rotate.onclick=()=>{viewer.toggleAttribute('auto-rotate');rotate.textContent=viewer.hasAttribute('auto-rotate')?'暂停旋转':'开始旋转'};document.getElementById('modelReset').onclick=()=>{viewer.cameraOrbit='35deg 65deg 105%';viewer.cameraTarget='auto auto auto'};document.getElementById('modelFullscreen').onclick=()=>{const stage=viewer.closest('.model-preview-card');if(document.fullscreenElement)document.exitFullscreen?.();else stage.requestFullscreen?.()};setTimeout(()=>{if(!customElements.get('model-viewer')&&!status.hidden){status.textContent='3D 查看器脚本未加载，请检查网络连接后刷新页面。';status.classList.add('error')}},12000)}

const routeBeforeNavigationRevision=showRoute;
showRoute=function(route,topic){if(route==='templates')route='layout';const needsSidebar=['foundation','components','dataviz','ux'].includes(route);document.querySelector('.app-layout').classList.toggle('without-sidebar',!needsSidebar);if(needsSidebar)buildSpecSidebar(route);if(['models','logos'].includes(route)){document.querySelectorAll('.app-route').forEach(el=>el.hidden=el.id!=='standardRoute');drawDoc(route,topic||'all')}else routeBeforeNavigationRevision(route,topic);if(route==='foundation')openSpec('Button 按钮');document.querySelectorAll('.primary-nav button').forEach(b=>b.classList.toggle('active',b.dataset.route===(needsSidebar?(route==='ux'?'ux':'foundation'):route)))};
document.querySelectorAll('.primary-nav button').forEach(b=>{const copy=b.cloneNode(true);b.replaceWith(copy);copy.onclick=()=>showRoute(copy.dataset.route)});

;
/* src/features/logo-builder.js */
// src/features/logo-builder.js
/* Catalog FX_LOGOS is loaded from src/data/logos.js. */
DOC_VIEWS.logos={title:'FX Logo 库',kicker:'BRAND ASSETS / FX LOGO',desc:'浏览完整标志，或将字母拖入画布拼装。素材保留原始颜色与比例。',tabs:[['all','全部标志']],tags:['12 组完整 Logo','组合 SVG']};
DOC_HTML['logos:all']='<section class="logo-gallery-section"><h2>全部标志</h2><div class="logo-grid">'+FX_LOGOS.map(x=>'<article class="logo-card"><div class="logo-art"><img src="'+x.src+'" alt="'+x.name+'"></div><div class="logo-meta"><strong>'+x.name+'</strong><a href="'+x.src+'" download="'+x.name+'.svg">下载 SVG ↓</a></div></article>').join('')+'</div></section><section class="logo-builder-section"><h2>手动拼装</h2><p class="doc-section-desc">拖动左侧字母到画布拼装。FX 标志默认保留，字母按原始比例显示。</p><div class="logo-editor"><div class="letter-tray" id="letterTray"></div><div><div class="logo-canvas" id="logoCanvas" tabindex="0" aria-label="Logo 拼装画布"></div><div class="editor-controls"><button id="pieceClear">清空</button><button id="pieceExport">导出 SVG</button></div><p class="demo-subtle">画布高度 218px · 宽度自动扩展 · 字母高度 200px · 固定间距 20px · 拖动吸附排序</p></div></div></section>';
DOC_HTML['logos:builder']=DOC_HTML['logos:all'];

/* Catalog LETTER_ASSETS is loaded from src/data/letters.js. */

let logoPieces=[],selectedPiece=-1;
/* Catalog FX_BUILDER_BASE is loaded from src/data/logo-base.js. */let canvasResizeObserver;
function mountLogoBuilder(){const canvas=$('logoCanvas');if(!canvas)return;const tray=$('letterTray'),canvasH=218,gap=20;const scroller=document.createElement('div');scroller.className='logo-canvas-scroll';canvas.before(scroller);scroller.append(canvas);canvas.setAttribute('aria-label','Logo 拼装画布，拖动字母调整顺序，固定间距20像素');
 function arrange(){const total=logoPieces.reduce((sum,p)=>sum+p.w,0)+Math.max(0,logoPieces.length-1)*gap;const width=Math.max(scroller.clientWidth||800,Math.ceil(total+40));canvas.style.width=width+'px';let x=Math.round((width-total)/2);for(const p of logoPieces){p.x=x;p.y=Math.round((canvasH-p.h)/2);x+=p.w+gap}return width}
 function paint(){arrange();canvas.replaceChildren();logoPieces.forEach((p,i)=>{const el=document.createElement('div');el.className='logo-piece'+(selectedPiece===i?' selected':'');el.style.cssText='left:'+p.x+'px;top:'+p.y+'px;width:'+p.w+'px;height:'+p.h+'px';const img=document.createElement('img');img.src=p.src;img.draggable=false;img.style.objectFit='contain';el.append(img);el.onpointerdown=e=>{e.preventDefault();selectedPiece=i;paint();if(p.isFx)return;const move=ev=>{const box=scroller.getBoundingClientRect();if(ev.clientX>box.right-40)scroller.scrollLeft+=16;if(ev.clientX<box.left+40)scroller.scrollLeft-=16;const x=ev.clientX-canvas.getBoundingClientRect().left;const others=logoPieces.filter(a=>a!==p);let at=others.findIndex(a=>x<a.x+a.w/2);if(at<0)at=others.length;if(others[0]?.isFx)at=Math.max(1,at);others.splice(at,0,p);logoPieces=others;selectedPiece=at;paint()};const up=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);paint();canvas.focus()};window.addEventListener('pointermove',move);window.addEventListener('pointerup',up,{once:true})};canvas.append(el)})}
 function add(index,x){const a=LETTER_ASSETS[index];if(!a)return;const p={src:a.src,name:a.name,w:200*a.ratio,h:200};let at=x==null?logoPieces.length:logoPieces.findIndex(a=>x<a.x+a.w/2);if(at<0)at=logoPieces.length;if(logoPieces[0]?.isFx)at=Math.max(1,at);logoPieces.splice(at,0,p);selectedPiece=at;paint();scroller.scrollTo({left:Math.max(0,p.x+p.w-scroller.clientWidth+24),behavior:'smooth'})}
 tray.replaceChildren();LETTER_ASSETS.forEach((a,i)=>{const b=document.createElement('button');b.className='letter-item';b.draggable=true;b.title='拖入或点击添加 '+a.name;const img=document.createElement('img');img.alt=a.name;img.src=a.src;b.append(img);b.ondragstart=e=>{e.dataTransfer.setData('application/x-fx-letter',String(i));e.dataTransfer.effectAllowed='copy'};b.onclick=()=>add(i);tray.append(b)});
 canvas.ondragover=e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';const box=scroller.getBoundingClientRect();if(e.clientX>box.right-40)scroller.scrollLeft+=20;if(e.clientX<box.left+40)scroller.scrollLeft-=20};canvas.ondrop=e=>{e.preventDefault();const raw=e.dataTransfer.getData('application/x-fx-letter');if(raw==='')return;add(Number(raw),e.clientX-canvas.getBoundingClientRect().left)};
 function reset(){logoPieces=[{src:FX_BUILDER_BASE.src,w:FX_BUILDER_BASE.w,h:218,isFx:true}];selectedPiece=-1;scroller.scrollLeft=0;paint()}
 $('pieceClear').onclick=reset;
 canvas.onkeydown=e=>{const p=logoPieces[selectedPiece];if(!p||p.isFx)return;if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();logoPieces.splice(selectedPiece,1);selectedPiece=-1;paint()}else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const next=selectedPiece+(e.key==='ArrowLeft'?-1:1),min=logoPieces[0]?.isFx?1:0;if(next>=min&&next<logoPieces.length){[logoPieces[selectedPiece],logoPieces[next]]=[logoPieces[next],logoPieces[selectedPiece]];selectedPiece=next;paint()}}};
 $('pieceExport').onclick=async()=>{
  const button=$('pieceExport');button.disabled=true;
  try {
   const width=arrange();
   const images=await Promise.all(logoPieces.map(async p=>{
    const response=await fetch(p.src);if(!response.ok)throw Error('Asset unavailable');
    const blob=await response.blob();
    const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)});
    return '<image href="'+data+'" x="'+p.x+'" y="'+p.y+'" width="'+p.w+'" height="'+p.h+'" preserveAspectRatio="xMidYMid meet"/>';
   }));
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="218" viewBox="0 0 '+width+' 218">'+images.join('')+'</svg>';
   const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})),a=document.createElement('a');a.href=url;a.download='FX-custom-logo.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  } catch(error){alert('导出失败，请检查素材是否加载完成后重试。');console.error(error)}
  finally{button.disabled=false}
 };
 if(!logoPieces.length||!logoPieces[0]?.isFx)reset();else paint();if(canvasResizeObserver)canvasResizeObserver.disconnect();canvasResizeObserver=new ResizeObserver(()=>paint());canvasResizeObserver.observe(scroller)
}

const docBeforeBuilder=drawDoc;drawDoc=function(route,topic){docBeforeBuilder(route,topic);if(route==='logos')mountLogoBuilder()};

;
/* src/features/component-examples.js */
// src/features/component-examples.js
/* Catalog FULL_COMPONENT_DOCS is loaded from src/data/components.js. */;
function specExample(name){const k=name.split('-')[0];
if(k==='Button')return '<button class="primary">主要按钮</button><button>次要按钮</button><button>＋ 图标按钮</button><button disabled>禁用按钮</button>';
if(['Input','Form'].includes(k))return '<label>名称 <input placeholder="请输入名称"></label><label>必填字段 <input required placeholder="请输入内容"></label><textarea placeholder="请输入多行文本"></textarea><button class="primary">提交</button>';
if(['Radio','Checkbox','Switch'].includes(k))return [1,2,3].map((n)=>'<label><input type="'+(k==='Radio'?'radio':'checkbox')+'" name="sample-choice" '+(n===1?'checked':'')+(n===3?' disabled':'')+'> '+(k==='Switch'?'启用':'选项 ')+n+'</label>').join('');
if(['Select','Cascader','Tree'].includes(k))return '<select aria-label="选择项目"><option>请选择项目</option><optgroup label="一级分类"><option>二级选项 A</option><option>二级选项 B</option></optgroup></select><details><summary>父级节点</summary><label><input type="checkbox"> 子级项目</label></details>';
if(k==='DatePicker')return '<label>开始日期 <input type="date"></label><label>结束日期 <input type="date"></label><input type="time" aria-label="时间">';
if(k==='Stepper')return '<label>数量 <input type="number" min="0" max="100" value="1" step="1"></label><input type="number" disabled value="1">';
if(['Slider','Data Zoom 数据区域缩放组件'].includes(k))return '<label>数值 <input type="range" min="0" max="100" value="40" oninput="this.nextElementSibling.value=this.value"><output>40</output></label>';
if(k==='Upload')return '<label>选择上传文件 <input type="file" multiple></label><p class="demo-subtle">可选择多个文件，浏览器显示所选文件名称。</p>';
if(k==='Table')return '<table class="demo-table"><thead><tr><th>选择</th><th>名称</th><th>状态</th><th>操作</th></tr></thead><tbody>'+[1,2,3].map(n=>'<tr><td><input type="checkbox"></td><td>项目 '+n+'</td><td>正常</td><td><button>查看</button></td></tr>').join('')+'</tbody></table>';
if(k==='Progress'||k==='Loading')return '<progress value="65" max="100">65%</progress><span>65% / 加载中</span>';
if(['Popup','Drawer','Popconfirm'].includes(k))return '<button onclick="this.nextElementSibling.showModal()">打开'+name.split('-')[1]+'</button><dialog class="spec-dialog"><h3>标题名称</h3><p>操作内容与说明</p><form method="dialog"><button>取消</button><button class="primary">确认</button></form></dialog>';
if(['Message','Notification','Alert'].includes(k))return '<div role="status">✓ 操作成功</div><div role="alert">! 请检查输入内容</div><div>提示信息</div>';
if(k==='Tooltip')return '<button title="这里是文字提示内容">悬停查看提示</button>';
if(k==='Transfer')return '<select multiple aria-label="待选项目"><option>项目 A</option><option>项目 B</option><option>项目 C</option></select><button onclick="const a=this.previousElementSibling,b=this.nextElementSibling;Array.from(a.selectedOptions).forEach(o=>b.append(o))">添加 →</button><select multiple aria-label="已选项目"></select>';
if(k==='Tag'||k==='Badge')return '<span class="demo-pill good">成功</span><span class="demo-pill">默认标签</span><span class="demo-pill">消息 8</span>';
return '<button class="primary">当前项目</button><button onclick="this.parentElement.querySelectorAll(\'button\').forEach(b=>b.classList.remove(\'primary\'));this.classList.add(\'primary\')">项目二</button><button onclick="this.parentElement.querySelectorAll(\'button\').forEach(b=>b.classList.remove(\'primary\'));this.classList.add(\'primary\')">项目三</button>';
}
const sidebarBeforeSourceDocs=buildSpecSidebar;buildSpecSidebar=function(route){if(route==='ux')return sidebarBeforeSourceDocs(route);const side=document.querySelector('.app-sidebar');side.replaceChildren();const groups=[['基础',['Button','Favorites']],['导航',['Menu','Tabs','TopTabs']],['输入',['Form','Input','Radio','Checkbox','Select','Cascader','Tree','DatePicker','Switch','Stepper','Slider','Transfer']],['数据展示',['Table','Tag','Swiper','Tooltip','Upload','Loading','Progress','Data Zoom 数据区域缩放组件']],['消息提醒',['Badge','Message','Notification','Alert','Popconfirm']],['容器',['Popup','Drawer']]];groups.forEach(([label,keys])=>{const h=document.createElement('div');h.className='sidebar-group';h.textContent=label;side.append(h);FULL_COMPONENT_DOCS.filter(d=>keys.includes(d.name.split('-')[0])).forEach(d=>{const b=document.createElement('button');b.className='sidebar-link';b.textContent=d.name.replace('-',' ');b.onclick=()=>openSourceComponent(d.id);side.append(b)})})};
function openSourceComponent(id){const d=FULL_COMPONENT_DOCS.find(x=>x.id===id);if(!d)return;document.querySelectorAll('.app-route').forEach(el=>el.hidden=el.id!=='standardRoute');$('docKicker').textContent='UI STANDARD / WEB 设计规范 V3.0';$('docTitle').textContent=d.name.replace('-',' ');$('docDescription').textContent='组件示例与 Figma 规范内容';$('docTags').innerHTML='<span class="doc-tag">规范内容已纳入 HTML</span>';$('docTabs').replaceChildren();$('docContent').replaceChildren();const demo=document.createElement('div');demo.className='native-demo';demo.innerHTML=specExample(d.name);$('docContent').append(demo);const body=document.createElement('div');body.className='source-spec-body';let article=null;d.text.forEach((text,i)=>{const heading=/组件类型|组件状态|组件样式|组件尺寸|组件主题|组件内容|使用|说明|规范/.test(text)&&text.length<45;if(!article||heading){article=document.createElement('article');body.append(article);const h=document.createElement('h3');h.textContent=heading?text:'设计稿内容';article.append(h);if(heading)return}const para=document.createElement('p');para.textContent=text;article.append(para)});$('docContent').append(body);document.querySelectorAll('.app-sidebar button').forEach(b=>b.classList.toggle('active',b.textContent===d.name.replace('-',' ')))}
const routeBeforeSourceDocs=showRoute;showRoute=function(route,topic){routeBeforeSourceDocs(route,topic);if(route==='foundation'||route==='components')openSourceComponent(FULL_COMPONENT_DOCS[0].id)};

/* Catalog EXACT_BUTTON_HTML is loaded from src/data/button-examples.js. */
const componentBeforeExactButton=openSourceComponent;
openSourceComponent=function(id){const d=FULL_COMPONENT_DOCS.find(x=>x.id===id);if(!d||!d.name.startsWith('Button-'))return componentBeforeExactButton(id);document.querySelectorAll('.app-route').forEach(el=>el.hidden=el.id!=='standardRoute');$('docKicker').textContent='UI STANDARD / WEB 设计规范 V3.0';$('docTitle').textContent='Button 按钮';$('docDescription').textContent='浅色版 · 组件类型、状态与样式';$('docTags').replaceChildren();$('docTabs').replaceChildren();$('docContent').innerHTML='<div class="exact-button-host"><div class="exact-button-scale">'+EXACT_BUTTON_HTML+'</div></div>';const host=document.querySelector('.exact-button-host'),art=host.firstElementChild;const fit=()=>{const scale=Math.min(1,host.clientWidth/1440);art.style.transform='scale('+scale+')';host.style.height=(2326*scale)+'px'};fit();if(window.exactButtonObserver)window.exactButtonObserver.disconnect();window.exactButtonObserver=new ResizeObserver(fit);window.exactButtonObserver.observe(host);document.querySelectorAll('.app-sidebar button').forEach(b=>b.classList.toggle('active',b.textContent==='Button 按钮'))};

;
/* src/core/theme.js */
// src/core/theme.js
let globalTheme='dark';try{globalTheme=localStorage.getItem('fx-design-theme')==='light'?'light':'dark'}catch(e){}
function syncGlobalThemeContent(){document.querySelectorAll('.component-preview').forEach(el=>el.dataset.theme=globalTheme);const art=document.getElementById('exactButtonArtwork');if(art){const bg={'white':'#242424','rgb(255, 255, 255)':'#242424','rgb(231, 231, 231)':'#4b4b4b','rgb(220, 220, 220)':'#4b4b4b','rgb(243, 243, 243)':'#2c2c2c','rgb(197, 197, 197)':'#5e5e5e','rgb(255, 254, 166)':'#8c6900'};art.querySelectorAll('[style]').forEach(el=>{if(!el.dataset.originalSpecStyle)el.dataset.originalSpecStyle=el.getAttribute('style');el.setAttribute('style',el.dataset.originalSpecStyle);if(globalTheme==='dark'){const b=el.style.backgroundColor;if(bg[b])el.style.backgroundColor=bg[b];if(el.style.borderColor&&bg[el.style.borderColor])el.style.borderColor=bg[el.style.borderColor];const c=el.style.color;if(c.startsWith('rgba(0, 0, 0,')){const yellow=el.parentElement&&/255, 215, 2|255, 230, 43|217, 177, 0|255, 254, 166|140, 105, 0/.test(el.parentElement.style.backgroundColor);if(!yellow)el.style.color=c.replace('0, 0, 0,','255, 255, 255,')}if(c==='rgb(179, 140, 0)')el.style.color='#ffd702'}});if(!art.dataset.originalRootStyle)art.dataset.originalRootStyle=art.getAttribute('style');art.style.backgroundColor=globalTheme==='light'?'#ffffff':'#242424';const host=art.closest('.exact-button-host');host.style.backgroundColor=globalTheme==='light'?'#ffffff':'#242424'}}
function setGlobalTheme(theme){globalTheme=theme;document.documentElement.dataset.theme=theme;componentTheme=theme;const b=$('globalThemeToggle');if(b){b.textContent=theme==='dark'?'☀ 浅色':'☾ 深色';b.setAttribute('aria-label',theme==='dark'?'切换到浅色主题':'切换到深色主题');b.setAttribute('aria-pressed',theme==='light');}try{localStorage.setItem('fx-design-theme',theme)}catch(e){}webTheme=theme==='light'?'浅色':'深色';const p=PAGES[pageIndex];if(device==='web'&&(p.name==='浅色'||p.name==='深色')){pageIndex=PAGES.findIndex(x=>x.group==='web'&&x.name===webTheme);render()}syncGlobalThemeContent()}

new MutationObserver(()=>syncGlobalThemeContent()).observe($('docContent'),{childList:true,subtree:true});
setGlobalTheme(globalTheme);

;
/* src/features/specifications.js */
// src/features/specifications.js
/* Catalog NATIVE_SPEC_IMAGES is loaded from src/data/spec-images.js. */
/* Catalog UI_FOUNDATION_PAGES is loaded from src/data/ui-navigation.js. */
/* Catalog UX_SPEC_PAGES is loaded from src/data/ux-navigation.js. */
const FIGMA_COMPONENTS=FULL_COMPONENT_DOCS.map(x=>({name:x.name,id:x.id}));
const MANUAL_UI_SPECS=[
 {group:'基础',items:['Link 链接','Typography 排版']},
 {group:'布局',items:['Divider 分割线','Grid 栅格','Layout 布局','Space 间距']},
 {group:'导航',items:['Affix 固钉','Anchor 锚点','BackTop 回到顶部','Breadcrumb 面包屑','Dropdown 下拉菜单','Pagination 分页','Steps 步骤条','StickyTool 侧边栏']}
];
const MANUAL_UI_EXAMPLES={
 'Link 链接':['默认、悬停、已访问与禁用状态','文本链接用于导航和轻量操作；链接文案直接说明目标。','<div class="native-guide-row"><a href="#" class="guide-link">查看详情</a><a href="#" class="guide-link guide-link-muted">返回列表</a><a href="#" class="guide-link guide-link-disabled" aria-disabled="true">不可用</a></div>'],
 'Typography 排版':['标题、正文、辅助信息和数字层级','通过字号、字重、行高与颜色建立层级；同一层级保持一致。','<div class="guide-type"><h1>页面标题 24 / 32</h1><h2>区块标题 18 / 26</h2><p>正文 14 / 22，用于常规说明和表单信息。</p><small>辅助信息 12 / 20，用于时间、提示和次要元数据。</small></div>'],
 'Divider 分割线':['水平、垂直与带标题分割线','用于分隔相关内容，避免用多条粗线切碎页面。','<div class="native-guide-row guide-divider-demo"><span>基本信息</span><i></i><span>运行状态</span></div><div class="guide-divider-title"><span>更多设置</span></div>'],
 'Grid 栅格':['12 列布局、间距与响应式断点','以统一栅格组织页面内容；卡片列数随可用宽度变化。','<div class="guide-grid"><b>主内容 8 列</b><b>辅助内容 4 列</b><b>跨列内容</b></div>'],
 'Layout 布局':['应用框架、内容区与侧栏','固定全局导航，内容区域自适应；侧栏宽度稳定，窄屏收起。','<div class="guide-layout"><aside>侧边导航</aside><section><header>顶部操作区</header><main>内容工作区</main></section></div>'],
 'Space 间距':['间距采用 4 px 基数，常用 4 / 8 / 12 / 16 / 24 / 32','紧密控件使用 8 px；表单项使用 16 px；卡片与区块使用 24 px。','<div class="native-guide-row guide-spacing"><span>标签</span><button>8px</button><button>16px</button><button>24px</button></div>'],
 'Affix 固钉':['吸顶与底部固定','固定元素避开全局导航和遮挡区域，滚动时保持可见。','<div class="guide-affix-demo"><div>页面滚动区域</div><button>固定操作</button></div>'],
 'Anchor 锚点':['目录定位与当前章节反馈','点击章节目录后定位对应区块，并同步当前阅读位置。','<div class="native-guide-row"><nav class="guide-anchor"><a>概览</a><a class="active">配置详情</a><a>操作记录</a></nav><div>配置详情内容</div></div>'],
 'BackTop 回到顶部':['长页面的辅助返回入口','达到滚动阈值后出现；回到顶部后隐藏。','<div class="guide-backtop-demo"><span>长页面内容</span><button aria-label="回到顶部">↑</button></div>'],
 'Breadcrumb 面包屑':['展示当前位置与上级路径','仅上级节点可点击；当前页作为末级并保持清晰。','<nav class="guide-breadcrumb"><a>设备管理</a><span>›</span><a>设备列表</a><span>›</span><b>设备详情</b></nav>'],
 'Dropdown 下拉菜单':['点击展开、选择与关闭','菜单与触发控件对齐；选择后收起并更新当前值。','<details class="guide-dropdown"><summary>更多操作　⌄</summary><div><button>编辑</button><button>复制</button><button>归档</button></div></details>'],
 'Pagination 分页':['页码、上一页、下一页与总数','默认每页条数清晰；禁用状态有可见反馈。','<div class="native-guide-row guide-pagination"><button disabled>‹</button><button class="active">1</button><button>2</button><button>3</button><button>›</button><span>共 32 条</span></div>'],
 'Steps 步骤条':['水平步骤、当前步骤与完成步骤','线性任务显示进度；完成、当前与未开始状态保持可辨。','<ol class="guide-steps"><li class="done">创建</li><li class="active">配置</li><li>确认</li></ol>'],
 'StickyTool 侧边栏':['页面内快捷工具入口','在内容区侧边固定显示，避免覆盖主要操作；小屏切换为抽屉。','<div class="guide-sticky-demo"><div>工作内容区域</div><aside><button>帮助</button><button>反馈</button></aside></div>']
};
let activeNativeSpec=null;
function nativeCatalogEntry(name,theme){return Object.values(NATIVE_SPEC_IMAGES).find(x=>x.name===name&&x.theme===theme)||Object.values(NATIVE_SPEC_IMAGES).find(x=>x.name===name)}
function nativeSpecHost(entry){
 const host=document.createElement('figure');host.className='native-spec-host';
 const image=document.createElement('img');image.alt=entry.name+(entry.theme==='light'?' · 浅色版':entry.theme==='dark'?' · 深色版':'');image.src=entry.src;image.width=entry.w;image.height=entry.h;image.decoding='async';image.draggable=false;host.append(image);return host
}
function setNativeDocHeader(title,domain,theme){$('docKicker').textContent=domain==='ux'?'UX STANDARD / WEB 设计规范 V3.0':'UI STANDARD / WEB 设计规范 V3.0';$('docTitle').textContent=title.replace(/-/g,' ');$('docDescription').textContent=domain==='ux'?'交互原则、页面流程与操作行为规范 · Figma 源内容':theme==='source'?'Figma 源页面截图 · 按原稿纵向浏览':'组件类型、状态与示例 · '+(theme==='dark'?'深色版':'浅色版');$('docTags').replaceChildren();$('docTabs').replaceChildren()}

function colorSkillDownloadCard(){const card=document.createElement('section');card.className='color-skill-download';const info=document.createElement('div');const title=document.createElement('h2');title.textContent='北京发那科 UI 配色 Skill';const desc=document.createElement('p');desc.textContent='v1.0 · 配色规则、颜色白名单、深浅主题 Token 与 UI 参考案例';info.append(title,desc);const link=document.createElement('a');link.textContent='下载配色 Skill ↓';link.download='beijing-fanuc-ui-colors-v1.0.zip';link.href='./assets/generated/3d597fe52a1f689f7d22.zip';card.append(info,link);return card}
function openNativeComponent(name){
 const entry=nativeCatalogEntry(name,globalTheme);if(!entry){return false}
 activeNativeSpec={kind:'ui',name};document.querySelectorAll('.app-route').forEach(el=>el.hidden=el.id!=='standardRoute');
 setNativeDocHeader(name,'ui',entry.theme);if(name==='Color')$('docKicker').textContent='UI STANDARD / 通用规范';const c=$('docContent');c.replaceChildren(nativeSpecHost(entry));
 selectUISidebarLink('nativeName',name);return true
}
function openNativeUX(id){
 const meta=UX_SPEC_PAGES.find(x=>x.id===id);const entry=NATIVE_SPEC_IMAGES[id];if(!meta||!entry)return false;
 activeNativeSpec={kind:'ux',id};document.querySelectorAll('.app-route').forEach(el=>el.hidden=el.id!=='standardRoute');
 setNativeDocHeader(meta.name,'ux','source');const c=$('docContent');c.replaceChildren(nativeSpecHost(entry));
 document.querySelectorAll('.app-sidebar .sidebar-link').forEach(b=>b.classList.toggle('active',b.dataset.uxId===id));return true
}
buildSpecSidebar=function(route){
 const side=document.querySelector('.app-sidebar');side.replaceChildren();
 side.classList.toggle('ui-spec-navigation',route!=='ux');
 const cap=document.createElement('div');cap.className='sidebar-caption';cap.textContent=route==='ux'?'UX / 体验规范':'UI / 组件规范';side.append(cap);
 if(route==='ux'){
  const groups=[['体验基础',UX_SPEC_PAGES.slice(0,6)],['页面与交互',UX_SPEC_PAGES.slice(6)]];
  for(const [group,items] of groups){const label=document.createElement('div');label.className='sidebar-group';label.textContent=group;side.append(label);for(const item of items){const b=document.createElement('button');b.className='sidebar-link';b.textContent=item.name;b.dataset.uxId=item.id;b.onclick=()=>openNativeUX(item.id);side.append(b)}}
 }else{
  const common = document.createElement('div');
  common.className = 'ui-spec-common';
  const commonTitle = document.createElement('h2');
  commonTitle.className = 'ui-spec-scope-title';
  commonTitle.textContent = '通用规范';
  common.append(commonTitle, uiSidebarLink('UI 原则', 'uiOverview', 'true', openUIOverview));

  const web = document.createElement('details');
  web.className = 'ui-spec-web';
  const summary = document.createElement('summary');
  summary.className = 'sidebar-link ui-spec-scope-link';
  summary.textContent = 'Web 端规范';
  const webList = document.createElement('div');
  webList.className = 'ui-spec-web-list';
  web.append(summary, webList);
  webList.append(uiSidebarLink('前端实施规范', 'webGuide', 'true', () => openWebDeveloperGuide()));


  const foundationLink = item => uiSidebarLink(item.label, 'nativeName', item.name, () => openNativeComponent(item.name));
  for (const item of UI_FOUNDATION_PAGES.filter(item => item.group === '通用规范')) {
    common.append(foundationLink(item));
  }

  const webFoundations = UI_FOUNDATION_PAGES.filter(item => item.group !== '通用规范');
  for (const group of new Set(webFoundations.map(item => item.group))) {
    appendUISidebarGroup(webList, group, webFoundations.filter(item => item.group === group).map(foundationLink));
  }

  const list = [];
  const seen = new Set();
  for (const item of FIGMA_COMPONENTS) {
    if (seen.has(item.name)) continue;
    seen.add(item.name);
    list.push(item);
  }
  const groups=[['基础与导航',list.filter(x=>/Button|Menu|Tabs|Favorites/.test(x.name))],['表单与输入',list.filter(x=>/Form|Input|Radio|Checkbox|Select|Cascader|Switch|Stepper|Slider|Transfer|Upload|DatePicker/.test(x.name))],['数据展示与反馈',list.filter(x=>/Badge|Tag|Swiper|Tooltip|Message|Notification|Alert|Loading|Progress|Data Zoom|Tree|Table|Popup|Drawer|Popconfirm/.test(x.name))]];
  for (const [group, items] of groups) {
    const links = items.map(item => uiSidebarLink(item.name.replace(/-/g,' '), 'nativeName', item.name, () => openSourceComponent(item.id)));
    appendUISidebarGroup(webList, group, links);
  }

  const touch = uiSidebarLink('边缘侧', 'uiTouch', 'true', () => {
    web.open = false;
    openUITouchPlaceholder();
  });
  touch.classList.add('ui-spec-scope-link');
  side.append(common, web, touch);
 }
};

function uiSidebarLink(label, key, value, open) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'sidebar-link';
  button.textContent = label;
  button.dataset[key] = value;
  button.onclick = open;
  return button;
}

function appendUISidebarGroup(parent, title, links) {
  const label = document.createElement('div');
  label.className = 'sidebar-group';
  label.textContent = title;
  parent.append(label, ...links);
}

function selectUISidebarLink(key, value) {
  for (const button of document.querySelectorAll('.ui-spec-navigation button.sidebar-link')) {
    const active = button.dataset[key] === value;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  }
}

function openWebDeveloperGuide() {
  activeNativeSpec=null;
  $('docKicker').textContent='UI STANDARD / WEB v3.0';
  $('docTitle').textContent='前端实施规范';
  $('docDescription').textContent='Web 端设计原则、基础样式、主题变量与组件验收。';
  $('docTags').replaceChildren();
  $('docTabs').replaceChildren();
  window.mountWebUIGuide($('docContent'));
  selectUISidebarLink('webGuide','true');
}

function openUITouchPlaceholder() {
  activeNativeSpec = null;
  $('docKicker').textContent = 'UI STANDARD / TOUCH';
  $('docTitle').textContent = '触摸屏规范';
  $('docDescription').textContent = '';
  $('docTags').replaceChildren();
  $('docTabs').replaceChildren();
  window.mountFXOSTouchSpec($('docContent'));
  selectUISidebarLink('uiTouch', 'true');
}

function openUIOverview(){activeNativeSpec=null;$('docKicker').textContent='UI STANDARD / 设计原则';$('docTitle').textContent='UI原则';$('docDescription').textContent='品牌一致性、信息层级、克制设计与工业品质。';$('docTags').replaceChildren();$('docTabs').replaceChildren();$('docContent').replaceChildren(nativeSpecHost({name:'UI 原则',theme:'source',w:3840,h:2160,src:"./assets/generated/3b9812abcd627dd5ace6.png"}));selectUISidebarLink('uiOverview','true')}
function openManualUISpec(name){const item=MANUAL_UI_EXAMPLES[name];if(!item)return;activeNativeSpec={kind:'manual',name};document.querySelectorAll('.app-route').forEach(el=>el.hidden=el.id!=='standardRoute');$('docKicker').textContent='UI STANDARD / 基础规范';$('docTitle').textContent=name;$('docDescription').textContent='设计原则、状态说明与代码示例';$('docTags').replaceChildren();$('docTabs').replaceChildren();$('docContent').innerHTML='<div class="manual-spec"><section><h2>'+item[0]+'</h2><p>'+item[1]+'</p>'+item[2]+'</section><section><h2>使用要点</h2><ul><li>使用语义明确的 HTML 元素，保证键盘与辅助技术可访问。</li><li>状态变化提供可感知反馈，并维持一致的视觉层级。</li><li>在窄屏下优先保证主要内容与操作可见。</li></ul></section></div>';document.querySelectorAll('.app-sidebar .sidebar-link').forEach(b=>b.classList.toggle('active',b.dataset.manualName===name))}
const openSourceComponentBeforeNative=openSourceComponent;
openSourceComponent=function(id){const d=FULL_COMPONENT_DOCS.find(x=>x.id===id);if(d&&openNativeComponent(d.name))return;return openSourceComponentBeforeNative(id)};
const showRouteBeforeNativeUX=showRoute;
showRoute=function(route,topic){showRouteBeforeNativeUX(route,topic);if(route==='ux'){buildSpecSidebar('ux');openNativeUX(UX_SPEC_PAGES[0].id)}else if(route==='foundation'||route==='components'){buildSpecSidebar(route);openUIOverview()}};
const setGlobalThemeBeforeNative=setGlobalTheme;
setGlobalTheme=function(theme){setGlobalThemeBeforeNative(theme);if(activeNativeSpec?.kind==='ui')openNativeComponent(activeNativeSpec.name);else if(activeNativeSpec?.kind==='ux')openNativeUX(activeNativeSpec.id)};

;
/* src/features/chart-colors.js */
// src/features/chart-colors.js
const chartColorsFrame=document.getElementById('chartColorsFrame');
chartColorsFrame.src='./tools/chart-colors/index.html';
const showRouteBeforeChartColors=showRoute;
showRoute=function(route,topic){
 if(route==='chart-colors'){
  document.querySelector('.app-layout').classList.add('without-sidebar');
  document.querySelectorAll('.app-route').forEach(el=>el.hidden=el.id!=='chartColorsRoute');
  document.querySelectorAll('.primary-nav button').forEach(b=>b.classList.toggle('active',b.dataset.route==='chart-colors'));
  return;
 }
 showRouteBeforeChartColors(route,topic);
};

;
/* src/services/model-storage.js */
let modelDBPromise;
function modelDB(){if(!modelDBPromise)modelDBPromise=new Promise((resolve,reject)=>{const req=indexedDB.open('fanuc-model-library',1);req.onupgradeneeded=()=>req.result.createObjectStore('models',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});return modelDBPromise}
async function modelStore(record){const db=await modelDB();return new Promise((resolve,reject)=>{const tx=db.transaction('models','readwrite');tx.objectStore('models').put({...record,src:undefined});tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)})}

;
/* src/services/model-downloads.js */
function modelDownloadFilename(name) {
  return name.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '-').trim().replace(/[. ]+$/, '') || '模型';
}

// Local imports use a stored ZIP so the GLB can be downloaded again without a server.
async function importedModelArchive(record, basename) {
  const encoder = new TextEncoder();
  const entries = [
    [basename + '.glb', new Uint8Array(await record.blob.arrayBuffer())],
    ['模型说明.txt', encoder.encode(`${record.name}\n来源：本地导入。\n本次导入提供的文件为 GLB。\n`)],
  ];
  const files = [];
  const directory = [];
  let fileOffset = 0;
  let directorySize = 0;
  if (entries[0][1].length > 0xffff0000) throw new Error('ZIP 文件过大');

  for (const [name, content] of entries) {
    const filename = encoder.encode(name);
    let crc = -1;
    for (const byte of content) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }

    const header = new DataView(new ArrayBuffer(30));
    header.setUint32(0, 0x04034b50, true);
    header.setUint16(4, 20, true);
    header.setUint16(6, 0x0800, true); // UTF-8 names
    header.setUint16(12, 33, true); // 1980-01-01
    header.setUint32(14, ~crc, true);
    header.setUint32(18, content.length, true);
    header.setUint32(22, content.length, true);
    header.setUint16(26, filename.length, true);

    const index = new DataView(new ArrayBuffer(46));
    index.setUint32(0, 0x02014b50, true);
    index.setUint16(4, 20, true);
    new Uint8Array(index.buffer, 6, 26).set(new Uint8Array(header.buffer, 4, 26));
    index.setUint32(42, fileOffset, true);
    files.push(header.buffer, filename, content);
    directory.push(index.buffer, filename);
    fileOffset += header.byteLength + filename.length + content.length;
    directorySize += index.byteLength + filename.length;
  }

  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, fileOffset, true);
  return new Blob([...files, ...directory, end.buffer], {type: 'application/zip'});
}

function modelCardDownload(record) {
  const basename = modelDownloadFilename(record.name);
  const control = document.createElement(record.builtin ? 'a' : 'button');
  control.className = 'mg-download';
  control.textContent = '下载 ↓';
  control.setAttribute('aria-label', '下载 ' + record.name + ' ZIP');

  if (record.builtin) {
    control.href = './assets/models/downloads/' + encodeURIComponent(record.id) + '.zip';
    control.download = basename + '.zip';
  } else {
    control.type = 'button';
    control.onclick = async () => {
      control.disabled = true;
      try {
        const archive = await importedModelArchive(record, basename);
        const url = URL.createObjectURL(archive);
        const link = document.createElement('a');
        link.href = url;
        link.download = basename + '.zip';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      } catch (error) {
        console.error('下载模型失败', error);
        const note = document.getElementById('mgNote');
        if (note) note.textContent = '无法打包此模型，请重试。';
      } finally {
        control.disabled = false;
      }
    };
  }
  return control;
}

;
/* src/features/model-library.js */
// src/features/model-library.js
// Model gallery: one lightweight poster per card, one active 3D preview.
DOC_VIEWS.models={title:'3D 模型库',kicker:'DESIGN ASSETS / 3D MODEL LIBRARY',desc:'集中浏览设备与工业模型，点击卡片旋转、缩放查看。支持批量导入 GLB 模型。',tabs:[['all','全部模型']],tags:['卡片目录','在线预览']};
DOC_HTML['models:all']=`<section class="mg-twin-stage" id="mgTwinStage"><iframe id="mgTwinFrame" data-scene="studio" src="./tools/twin-template/index.html?studio&v=cnc-static-20261211" title="3D 模型预览"></iframe></section>
<div class="mg-groups" id="mgGroups" role="group" aria-label="模型类型">
  <button type="button" data-model-group="all" aria-pressed="true">全部</button>
  <button type="button" data-model-group="lines" aria-pressed="false">产线</button>
  <button type="button" data-model-group="machines" aria-pressed="false">机床</button>
  <button type="button" data-model-group="tools" aria-pressed="false">刀具</button>
</div>
<div class="mg-tools"><input id="mgSearch" type="search" placeholder="搜索模型名称" aria-label="搜索模型名称"><select id="mgCategory" aria-label="模型分类"><option value="">全部分类</option></select><span id="mgCount" aria-live="polite"></span><button id="mgImport">＋ 导入模型</button><input id="mgFiles" type="file" accept=".glb" multiple hidden></div><p class="mg-note" id="mgNote" role="status">导入的模型保存在当前浏览器中，可批量选择 GLB 文件。</p><div class="mg-grid" id="mgGrid"></div><dialog id="mgDialog" class="mg-dialog"><header><h2 id="mgTitle"></h2><button id="mgClose" aria-label="关闭预览">×</button></header><div id="mgStage"></div><footer><span id="mgStatus" role="status"></span><button id="mgRotate">自动旋转</button><button id="mgReset">重置视角</button><a id="mgDownload" download style="display:none">下载模型 ↓</a></footer></dialog>`;
const modelRecords = [
  ...MODEL_CATALOG.filter(record => !record.toolModel),
  ...CNC_MACHINE_CATALOG,
  ...MODEL_CATALOG.filter(record => record.toolModel),
].map(record => ({...record}));

let activeModelGroup = 'all';
let galleryPreview = modelRecords.find(record => record.id === 'cnc-machine-05');
let galleryPreviewPending = false;
const readyPreviewFrames = new WeakSet();

function recordsInModelGroup() {
  return modelRecords.filter(record => {
    const group = record.toolModel ? 'tools' : record.group;
    return !record.webTemplate && (activeModelGroup === 'all' || group === activeModelGroup);
  });
}

function modelCategory(record) {
  return record.category || '产线与设备';
}

function updateModelCategories() {
  const select = document.getElementById('mgCategory');
  const selected = select.value;
  const categories = [...new Set(recordsInModelGroup().map(modelCategory))].sort();
  select.replaceChildren(new Option('全部分类', ''));
  for (const category of categories) select.add(new Option(category, category));
  if (categories.includes(selected)) select.value = selected;
}

function selectModelGroup(group) {
  activeModelGroup = group;
  for (const button of document.querySelectorAll('#mgGroups button')) {
    button.setAttribute('aria-pressed', String(button.dataset.modelGroup === group));
  }
  updateModelCategories();
  modelGalleryDraw();
}
let modelsLoaded=false,modelThumbBusy=false;
function modelSize(size){return (size/1048576).toFixed(1)+' MB'}
function modelGalleryDraw(){const grid=document.getElementById('mgGrid');if(!grid)return;const q=document.getElementById('mgSearch').value.trim().toLowerCase(),category=document.getElementById('mgCategory')?.value||'',found=recordsInModelGroup().filter(x=>(!category||modelCategory(x)===category)&&[x.name,x.category,x.description].join(' ').toLowerCase().includes(q));document.getElementById('mgCount').textContent=found.length+' 个模型';grid.replaceChildren();for(const r of found){const card=document.createElement('article');card.className='mg-card';card.dataset.modelId=r.id;card.classList.toggle('selected',r.id===galleryPreview?.id);const art=document.createElement('button');art.className='mg-art';art.setAttribute('aria-label','预览 '+r.name);if(r.thumbnail){const img=document.createElement('img');img.src=r.thumbnail;img.alt=r.name;img.loading='lazy';art.append(img)}else{const icon=document.createElement('span');icon.className='mg-placeholder';icon.textContent='◇';art.append(icon)}const badge=document.createElement('span');badge.className='mg-format';badge.textContent=r.webTemplate?'网页模板':'GLB';art.append(badge);art.onclick=()=>openModelPreview(r);const body=document.createElement('div');body.className='mg-meta';const title=document.createElement('button');title.className='mg-name';title.textContent=r.name;title.onclick=()=>openModelPreview(r);card.title=r.description||r.name;const meta=document.createElement('p');meta.textContent=modelSize(r.size)+' · '+(r.category|| (r.builtin?'内置模型':'本地导入'));const actions=document.createElement('div');actions.className='mg-card-actions';const view=document.createElement('button');view.textContent='在线预览 ↗';view.onclick=()=>openModelPreview(r);actions.append(view);if(!r.builtin)actions.append(modelCardDownload(r));if(!r.builtin){const remove=document.createElement('button');remove.textContent='移除';remove.onclick=async()=>{if(!confirm('从模型库移除“'+r.name+'”？'))return;try{const db=await modelDB();await new Promise((resolve,reject)=>{const tx=db.transaction('models','readwrite');tx.objectStore('models').delete(r.id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});modelRecords.splice(modelRecords.indexOf(r),1);URL.revokeObjectURL(r.src);modelGalleryDraw()}catch{document.getElementById('mgNote').textContent='移除失败，请重试。'}};actions.append(remove)}body.append(title,meta,actions);card.append(art,body);grid.append(card)}if(!found.length){const empty=document.createElement('p');empty.className='mg-empty';empty.textContent=q||category||activeModelGroup!=='all'?'没有匹配的模型':'还没有模型，点击“导入模型”添加。';grid.append(empty)}}
function openToolStudio(record) {
  const dialog=document.getElementById('mgDialog'), stage=document.getElementById('mgStage');
  const status=document.getElementById('mgStatus');
  const rotate=document.getElementById('mgRotate'), reset=document.getElementById('mgReset');
  const download=document.getElementById('mgDownload');
  const viewer=document.createElement('iframe');
  viewer.title=record.name+' · 刀具 3D 预览';
  viewer.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;display:block';
  document.getElementById('mgTitle').textContent=record.name;
  download.href=record.src;
  download.download=record.filename;
  let spinning=false, ready=false;
  function showSpin(on){spinning=on;rotate.setAttribute('aria-pressed',String(on));rotate.textContent=on?'停止旋转':'自动旋转';}
  function setReady(on){ready=on;rotate.disabled=reset.disabled=!on;}
  showSpin(false);
  setReady(false);
  status.textContent='正在加载 3D 预览…';
  let timer;
  const post=message=>viewer.contentWindow?.postMessage(message,location.origin);
  const onClose=()=>{clearTimeout(timer);window.removeEventListener('message',onMessage);rotate.onclick=reset.onclick=null;};
  function fail(){clearTimeout(timer);status.textContent='预览加载失败，可关闭后重试或下载模型。';}
  function onMessage(event) {
    if(!dialog.open||!viewer.isConnected||event.origin!==location.origin||event.source!==viewer.contentWindow) return;
    const data=event.data;
    if(data?.type==='twin-stage-ready') {
      post({type:'twin-model',id:record.id,url:new URL(record.src,location.href).href,name:record.name});
    } else if(data?.type==='twin-model-ready'&&data.id===record.id) {
      clearTimeout(timer);setReady(true);status.textContent='拖动旋转 · 滚轮或双指缩放';
    } else if(data?.type==='twin-model-error'||data?.type==='twin-stage-error') {
      fail();
    } else if(data?.type==='twin-tool-close') {
      dialog.close();
    }
  }
  rotate.onclick=()=>{if(!ready)return;showSpin(!spinning);post({type:'twin-tool-control',action:'rotate',enabled:spinning});};
  reset.onclick=()=>{if(!ready)return;showSpin(false);post({type:'twin-tool-control',action:'reset'});};
  window.addEventListener('message',onMessage);
  dialog.addEventListener('close',onClose,{once:true});
  viewer.src='./tools/twin-template/index.html?studio&tool-studio&v=tools-studio-20261211b';
  stage.replaceChildren(viewer);
  dialog.showModal();
  timer=setTimeout(fail,25000);
}
function openModelPreview(r){if(r.toolModel){openToolStudio(r);return;}const restoreOriginalLine = r.id === 'builtin-machine' && galleryPreview.id !== r.id;
  galleryPreview = r;
  galleryPreviewPending = true;
  document.getElementById('mgNote').textContent = '正在加载模型…';
  for (const card of document.querySelectorAll('#mgGrid .mg-card')) {
    card.classList.toggle('selected', card.dataset.modelId === r.id);
  }
  mountModelFrame(restoreOriginalLine);
}

function mountModelFrame(reload = false) {
  const frame = document.getElementById('mgTwinFrame');
  const scene = galleryPreview.previewScene || 'studio';
  if (reload || frame.dataset.scene !== scene) {
    const next = frame.cloneNode();
    next.dataset.scene = scene;
    next.src = './tools/twin-template/index.html?' + scene + (scene === 'studio' ? '&v=cnc-static-20261211' : '');
    frame.replaceWith(next);
    return;
  }
  sendModelToFrame(frame);
}

function finishModelPreview() {
  if (!galleryPreviewPending) return;
  document.getElementById('mgNote').textContent = '已显示 ' + galleryPreview.name;
  galleryPreviewPending = false;
}

function sendModelToFrame(frame) {
  if (!readyPreviewFrames.has(frame)) return;
  if (galleryPreview.id === 'builtin-machine') {
    finishModelPreview();
    return;
  }
  frame.contentWindow.postMessage({
    type: 'twin-model',
    id: galleryPreview.id,
    url: new URL(galleryPreview.src, location.href).href,
    name: galleryPreview.name,
  }, location.origin);
}

window.addEventListener('message', event => {
  const frame = document.getElementById('mgTwinFrame');
  if (!frame || event.origin !== location.origin || event.source !== frame.contentWindow) return;
  const message = event.data;
  if (message?.type === 'twin-stage-ready') {
    readyPreviewFrames.add(frame);
    sendModelToFrame(frame);
    return;
  }
  const note = document.getElementById('mgNote');
  if (message?.type === 'twin-stage-error') {
    note.textContent = '无法启动 3D 预览，请刷新页面。';
    return;
  }
  if (!message || message.id !== galleryPreview?.id) return;
  if (message.type === 'twin-model-ready') finishModelPreview();
  if (message.type === 'twin-model-error') {
    note.textContent = '模型加载失败，请重新选择。';
    galleryPreviewPending = false;
  }
});

async function modelThumbnails(){if(modelThumbBusy||!document.getElementById('mgGrid'))return;modelThumbBusy=true;try{await Promise.race([customElements.whenDefined('model-viewer'),new Promise((_,reject)=>setTimeout(()=>reject(Error('viewer timeout')),15000))]);for(const r of modelRecords.filter(x=>!x.webTemplate&&!x.thumbnail&&!x.thumbTried)){if(!document.getElementById('mgGrid'))break;r.thumbTried=true;const viewer=document.createElement('model-viewer');viewer.style.cssText='position:fixed;left:0;top:0;width:480px;height:340px;opacity:.001;z-index:-1;pointer-events:none;background:#1b1b1b';viewer.setAttribute('environment-image','neutral');viewer.setAttribute('shadow-intensity','1');viewer.setAttribute('camera-orbit','35deg 65deg 105%');viewer.setAttribute('interaction-prompt','none');document.body.append(viewer);try{await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('thumbnail timeout')),30000);viewer.addEventListener('load',()=>{clearTimeout(timer);resolve()},{once:true});viewer.addEventListener('error',()=>{clearTimeout(timer);reject(Error('load failed'))},{once:true});viewer.src=r.src});await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));r.thumbnail=viewer.toDataURL('image/webp',.85);if(!r.builtin)await modelStore(r);modelGalleryDraw()}catch{r.thumbTried=true}finally{viewer.remove()}}}catch{const note=document.getElementById('mgNote');if(note)note.textContent='模型查看器未加载，联网刷新后可生成封面和在线预览。'}finally{modelThumbBusy=false}}
mountMachineModel=async function(){const search=document.getElementById('mgSearch');if(!search)return;search.oninput=modelGalleryDraw;const categorySelect=document.getElementById('mgCategory');const groups=document.querySelectorAll('#mgGroups button');
for(const button of groups) button.onclick=()=>selectModelGroup(button.dataset.modelGroup);
selectModelGroup(activeModelGroup);
mountModelFrame();
categorySelect.onchange=modelGalleryDraw;const files=document.getElementById('mgFiles'),note=document.getElementById('mgNote'),dialog=document.getElementById('mgDialog');document.getElementById('mgImport').onclick=()=>files.click();document.getElementById('mgClose').onclick=()=>dialog.close();dialog.addEventListener('close',()=>document.getElementById('mgStage').replaceChildren());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});files.onchange=async()=>{const batch=[...files.files];if(!batch.length)return;document.getElementById('mgImport').disabled=true;let added=0,failed=0;for(const file of batch){note.textContent='正在导入 '+file.name+'…';try{if(!/\.glb$/i.test(file.name))throw Error('format');const magic=new DataView(await file.slice(0,12).arrayBuffer());if(magic.byteLength<12||magic.getUint32(0,true)!==0x46546c67||magic.getUint32(4,true)!==2)throw Error('invalid GLB');const record={id:crypto.randomUUID?.()||String(Date.now()+Math.random()),name:file.name.replace(/\.glb$/i,''),filename:file.name,size:file.size,blob:file};await modelStore(record);record.src=URL.createObjectURL(file);modelRecords.push(record);added++}catch{failed++}}document.getElementById('mgImport').disabled=false;files.value='';note.textContent='已导入 '+added+' 个模型'+(failed?'，'+failed+' 个文件导入失败，请确认是有效 GLB 文件且存储空间充足。':'，保存在当前浏览器中。');if(added)selectModelGroup('all');modelThumbnails()};modelGalleryDraw();if(!modelsLoaded){try{const db=await modelDB(),saved=await new Promise((resolve,reject)=>{const req=db.transaction('models').objectStore('models').getAll();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});for(const r of saved)if(!modelRecords.some(x=>x.id===r.id)){r.src=URL.createObjectURL(r.blob);modelRecords.push(r)}modelsLoaded=true;updateModelCategories();modelGalleryDraw()}catch{note.textContent='当前浏览器无法保存导入模型，请使用本地预览链接打开。'}}modelThumbnails()};

;
/* src/main.js */
// src/main.js
const initialView = new URLSearchParams(location.search).get('view');
showRoute(initialView === 'ui' ? 'foundation' : initialView === 'models' ? 'models' : 'overview');

const overviewHero=document.querySelector('.industrial-overview');
if(overviewHero && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 let targetX=78,targetY=38,currentX=78,currentY=38,raf=0;
 const renderSmoke=()=>{currentX+=(targetX-currentX)*.12;currentY+=(targetY-currentY)*.12;overviewHero.style.setProperty('--mx',currentX.toFixed(2)+'%');overviewHero.style.setProperty('--my',currentY.toFixed(2)+'%');if(Math.abs(targetX-currentX)>.06||Math.abs(targetY-currentY)>.06)raf=requestAnimationFrame(renderSmoke);else raf=0};
 overviewHero.addEventListener('pointermove',event=>{targetX=Math.max(0,Math.min(100,event.clientX/innerWidth*100));targetY=Math.max(0,Math.min(100,event.clientY/innerHeight*100));overviewHero.classList.add('is-pointer-active');if(!raf)raf=requestAnimationFrame(renderSmoke)});
 overviewHero.addEventListener('pointerleave',()=>overviewHero.classList.remove('is-pointer-active'));
}





addEventListener('pointermove',event=>{const home=document.getElementById('overviewRoute'),frame=document.getElementById('haloPrismStage');if(home&&!home.hidden&&frame?.contentWindow){const rect=frame.getBoundingClientRect();if(event.clientY>=rect.top&&event.clientY<=rect.bottom)frame.contentWindow.postMessage({type:'halo-pointer',x:(event.clientX-rect.left)/rect.width,y:(event.clientY-rect.top)/rect.height},'*')}},{passive:true});

(()=>{const frame=document.getElementById('haloPrismStage'),copy=document.querySelector('.ov-hero-copy');if(!frame||!copy)return;const align=()=>{const r=frame.getBoundingClientRect(),c=copy.getBoundingClientRect();if(r.height)frame.contentWindow?.postMessage({type:'halo-layout',y:(c.top+c.height/2-r.top)/r.height},'*')};frame.addEventListener('load',()=>{align();setTimeout(align,1200)});new ResizeObserver(align).observe(copy);addEventListener('resize',align);document.fonts.ready.then(align)})();

(()=>{const route=document.getElementById('layoutRoute'),preview=route.querySelector('.preview');const align=()=>{const r=preview.getBoundingClientRect();if(r.width>0)route.style.setProperty('--device-nav-center',(r.left+r.width/2)+'px')};new ResizeObserver(align).observe(preview);addEventListener('resize',align);align()})();
