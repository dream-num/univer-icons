export type IconMetadata = {
  aliases: string[]
  category: IconCategory
  description: string
  keywords: string[]
  products: IconProduct[]
  role: IconRole
}

export type IconCategory =
  | 'brand'
  | 'chart'
  | 'collaboration'
  | 'currency'
  | 'data'
  | 'document'
  | 'editing'
  | 'formatting'
  | 'formula'
  | 'insert'
  | 'layout'
  | 'navigation'
  | 'presentation'
  | 'product'
  | 'shape'
  | 'spreadsheet'
  | 'status'
  | 'system'
  | 'view'

export type IconProduct =
  | 'bases'
  | 'boards'
  | 'common'
  | 'docs'
  | 'pdf'
  | 'sheets'
  | 'slides'
  | 'univer'

export type IconRole =
  | 'action'
  | 'data'
  | 'formatting'
  | 'layout'
  | 'navigation'
  | 'object'
  | 'product'
  | 'status'

const explicitIconMetadata = {
  ...editorIcons('docs', 'document', 'status', {
    'document-anchor-icon': [
      'Mark the paragraph anchoring a floating object.',
      '浮动对象 段落锚点',
    ],
  }),
  ...editorIcons('common', 'document', 'object', {
    'file-image-multi-icon': ['Image file attachment.', '图片文件'],
    'file-zip-multi-icon': ['ZIP file attachment.', '压缩文件'],
    'file-unknown-multi-icon': ['Unknown file attachment.', '未知文件'],
  }),
  ...editorIcons('common', 'status', 'status', {
    'warning-triangle-multi-icon': [
      'Warning badge for unavailable attachments.',
      '附件警告 三角叹号',
    ],
  }),
  ...editorIcons('bases', 'data', 'data', {
    'rating-heart-icon': ['Filled heart rating mark.', '心形评分'],
    'rating-thumb-icon': ['Filled thumb rating mark.', '点赞评分'],
    'rating-fire-icon': ['Filled fire rating mark.', '火焰评分'],
    'rating-smile-icon': ['Filled smile rating mark.', '笑脸评分'],
    'rating-bolt-icon': ['Filled bolt rating mark.', '闪电评分'],
    'rating-medal-icon': ['Filled medal rating mark.', '奖章评分'],
  }),
  ...editorIcons('boards', 'layout', 'layout', {
    'mind-layout-horizontal-icon': ['Preview the mindmap horizontal layout.', '左右思维导图'],
    'mind-layout-vertical-icon': ['Preview the mindmap vertical layout.', '上下思维导图'],
    'mind-tree-right-icon': ['Preview the tree right layout.', '向右树形图'],
    'mind-tree-left-icon': ['Preview the tree left layout.', '向左树形图'],
    'mind-tree-alternate-icon': ['Preview the tree alternate layout.', '交替树形图'],
    'mind-timeline-horizontal-icon': ['Preview the timeline horizontal layout.', '水平时间线'],
    'mind-timeline-vertical-icon': ['Preview the timeline vertical layout.', '垂直时间线'],
    'mind-branch-curve-icon': ['Preview the branch curve layout.', '曲线分支'],
    'mind-branch-rounded-orthogonal-icon': [
      'Preview the branch rounded orthogonal layout.',
      '圆角折线分支',
    ],
    'mind-branch-orthogonal-icon': ['Preview the branch orthogonal layout.', '直角折线分支'],
  }),
  ...editorIcons('docs', 'document', 'action', {
    'footnote-double-icon': ['Insert a footnote.', '脚注'],
    'reference-contents-icon': ['Insert a table of contents.', '目录'],
    'reference-add-text-icon': [
      'Set the table of contents level of a paragraph.',
      '添加文字 目录级别',
    ],
    'reference-update-icon': ['Update a generated reference table.', '更新目录 更新索引'],
    'reference-show-notes-icon': [
      'Show the footnote or endnote for a reference.',
      '显示备注 脚注 尾注',
    ],
    'reference-citation-icon': ['Insert an in-text citation.', '插入引文'],
    'reference-sources-icon': ['Manage citation sources.', '管理来源 管理源'],
    'reference-bibliography-icon': ['Insert a bibliography or works cited list.', '书目 参考文献'],
    'reference-caption-icon': ['Insert a caption for an object.', '插入题注'],
    'reference-figures-icon': ['Insert a table of figures.', '插入图表目录'],
    'reference-cross-reference-icon': ['Insert a cross-reference to another item.', '交叉引用'],
    'reference-mark-entry-icon': ['Mark selected text as an index entry.', '标记索引项 标记条目'],
    'reference-index-icon': ['Insert an alphabetical index.', '插入索引'],
    'reference-mark-authority-icon': [
      'Mark a legal citation for a table of authorities.',
      '标记法律引文',
    ],
    'reference-authorities-icon': [
      'Insert a table of cited legal authorities.',
      '插入引文目录 法律引文',
    ],
    'endnote-double-icon': ['Insert an endnote.', '尾注'],
    'return-to-reference-double-icon': ['Return to a note reference in the document.', '返回引用'],
    'footnote-settings-double-icon': ['Configure footnotes.', '脚注设置'],
    'endnote-settings-double-icon': ['Configure endnotes.', '尾注设置'],
  }),
  ...editorIcons('docs', 'collaboration', 'action', {
    'review-track-double-icon': ['Turn track changes on or off.', '审阅 修订 跟踪更改'],
    'review-accept-double-icon': ['Accept a tracked change.', '审阅 接受修订'],
    'review-reject-double-icon': ['Reject a tracked change.', '审阅 拒绝修订'],
    'review-markup-double-icon': ['Choose which revision marks to show.', '审阅 显示标记'],
    'review-pane-double-icon': ['Show or hide the reviewing pane.', '审阅窗格 修订列表'],
  }),
  ...editorIcons('docs', 'collaboration', 'navigation', {
    'review-previous-double-icon': ['Go to the previous tracked change.', '审阅 上一处修订'],
    'review-next-double-icon': ['Go to the next tracked change.', '审阅 下一处修订'],
  }),
  ...editorIcons('docs', 'layout', 'layout', {
    'wrap-inline-icon': ['Place an object inline with the text.', '嵌入型'],
    'wrap-square-icon': ['Wrap text around the sides of an object.', '四周型'],
    'wrap-top-bottom-icon': ['Place text above and below an object.', '上下型'],
    'wrap-behind-text-icon': ['Place an object behind the text.', '衬于文字下方'],
    'wrap-in-front-of-text-icon': ['Place an object in front of the text.', '浮于文字上方'],
  }),
  ...editorIcons('bases', 'data', 'data', {
    'person-icon': ['A person field.', '人员'],
    'phone-icon': ['A telephone number field.', '电话'],
    'email-icon': ['An email address field.', '邮箱'],
    'attachment-icon': ['An attachment field.', '附件'],
    'single-select-icon': ['A field with one selectable option.', '单选'],
    'created-by-icon': ['The person who created a record.', '创建人'],
    'updated-by-icon': ['The person who last updated a record.', '修改人'],
    'created-at-icon': ['The time a record was created.', '创建时间'],
    'updated-at-icon': ['The time a record was last updated.', '更新时间'],
  }),
  ...editorIcons('bases', 'view', 'layout', {
    'kanban-view-icon': ['Show records on a kanban board.', '看板'],
    'gantt-view-icon': ['Show records on a Gantt timeline.', '甘特图'],
    'panel-left-close-icon': ['Collapse the left panel.', '收起左侧面板'],
    'panel-left-open-icon': ['Expand the left panel.', '展开左侧面板'],
    'view-settings-icon': ['Configure the current view.', '视图设置'],
  }),
  ...editorIcons('sheets', 'formatting', 'formatting', {
    'distributed-align-icon': ['Spread cell text evenly across its width.', '分散对齐'],
  }),
  ...editorIcons('sheets', 'data', 'status', {
    'pivot-filter-double-icon': ['Filter fields in a pivot table.', '数据透视表 筛选字段'],
    'pivot-row-double-icon': ['Row fields in a pivot table.', '数据透视表 行字段'],
    'pivot-column-double-icon': ['Column fields in a pivot table.', '数据透视表 列字段'],
    'pivot-value-double-icon': ['Calculated values in a pivot table.', '数据透视表 值字段'],
    'filter-applied-icon': ['A filter is applied to this column.', '已筛选'],
    'filter-options-icon': ['Open filter options for this column.', '筛选选项'],
    'filter-sort-ascending-icon': ['A filtered column sorted in ascending order.', '筛选升序'],
    'filter-sort-descending-icon': ['A filtered column sorted in descending order.', '筛选降序'],
  }),
  'calculation-options-icon': {
    aliases: ['calculation-settings', 'iterative-calculation'],
    category: 'formula',
    description: 'Configure workbook calculation and iteration settings.',
    keywords: [
      'calculation',
      'formula',
      'settings',
      'iteration',
      'parameters',
      '计算选项',
      '迭代计算',
    ],
    products: ['sheets'],
    role: 'action',
  },
  'slicer-icon': {
    aliases: ['slicer', 'insert-slicer'],
    category: 'spreadsheet',
    description: 'Insert a slicer to filter spreadsheet data.',
    keywords: ['slicer', 'filter', 'pivot', 'table', '切片器'],
    products: ['sheets'],
    role: 'action',
  },
  'clear-filter-icon': {
    aliases: ['clear-filter', 'reset-filter'],
    category: 'data',
    description: 'Clear the current filter selection.',
    keywords: ['filter', 'clear', 'reset', 'slicer', 'timeline', '清除筛选'],
    products: ['sheets', 'bases'],
    role: 'action',
  },
  'pivot-chart-icon': {
    aliases: ['pivot-chart'],
    category: 'chart',
    description: 'Insert a pivot chart from spreadsheet data.',
    keywords: ['pivot', 'chart', 'insert', 'sheets', '透视图'],
    products: ['sheets'],
    role: 'action',
  },
  'pivot-chart-expand-icon': {
    aliases: ['pivot-chart-expand'],
    category: 'chart',
    description: 'Expand a pivot chart field hierarchy to show more detail.',
    keywords: ['pivot', 'chart', 'expand', 'hierarchy', 'detail', '展开'],
    products: ['sheets'],
    role: 'action',
  },
  'pivot-chart-collapse-icon': {
    aliases: ['pivot-chart-collapse'],
    category: 'chart',
    description: 'Collapse a pivot chart field hierarchy to hide detail.',
    keywords: ['pivot', 'chart', 'collapse', 'hierarchy', 'detail', '折叠'],
    products: ['sheets'],
    role: 'action',
  },
  'title-type-icon': {
    aliases: [],
    category: 'formatting',
    description: 'Apply the document title style.',
    keywords: ['title', 'text', 'style', '标题'],
    products: ['docs'],
    role: 'formatting',
  },
  'subtitle-type-icon': {
    aliases: [],
    category: 'formatting',
    description: 'Apply the document subtitle style.',
    keywords: ['subtitle', 'text', 'style', '副标题'],
    products: ['docs'],
    role: 'formatting',
  },
  'text-color-swatch-double-icon': {
    aliases: [],
    category: 'formatting',
    description: 'Preview a document text color.',
    keywords: ['text', 'color', 'swatch', '字体颜色'],
    products: ['docs'],
    role: 'formatting',
  },
  'doc-paste-options-icon': {
    aliases: ['paste-options', 'clipboard-options'],
    category: 'editing',
    description: 'Choose how to format pasted document content.',
    keywords: ['docs', 'paste', 'clipboard', 'format', 'options', '粘贴选项'],
    products: ['docs'],
    role: 'action',
  },
  'paragraph-setting-icon': {
    aliases: ['paragraph-properties', 'paragraph-format'],
    category: 'formatting',
    description: 'Open paragraph settings for indentation, spacing, and alignment.',
    keywords: ['docs', 'paragraph', 'settings', 'indentation', 'spacing', 'alignment', '段落设置'],
    products: ['docs'],
    role: 'action',
  },
  'section-setting-icon': {
    aliases: ['section-properties', 'section-layout'],
    category: 'layout',
    description: 'Open document section settings for columns and page layout.',
    keywords: ['docs', 'section', 'settings', 'columns', 'page', 'layout', '节设置'],
    products: ['docs'],
    role: 'action',
  },
  'ai-assistant-multi-icon': {
    aliases: ['ai', 'assistant', 'automation'],
    category: 'collaboration',
    description: 'AI assistant source indicator.',
    keywords: ['ai', 'assistant', 'history', 'origin', 'collaboration', 'automation'],
    products: ['common'],
    role: 'status',
  },
  'bases-multi-icon': productMetadata('bases', 'Bases product icon.'),
  'boards-multi-icon': productMetadata('boards', 'Boards product icon.'),
  'callout-icon': {
    aliases: ['text-callout', 'annotation'],
    category: 'insert',
    description: 'Open callout insertion tools.',
    keywords: ['callout', 'annotation', 'insert', 'text', 'toolbar'],
    products: ['common'],
    role: 'action',
  },
  'insert-below-double-icon': {
    aliases: ['insert-below', 'add-block-below'],
    category: 'insert',
    description: 'Insert new content below the current block.',
    keywords: ['insert', 'below', 'add', 'block', 'paragraph', '在下方插入'],
    products: ['docs'],
    role: 'action',
  },
  'chart-icon': {
    category: 'insert',
    role: 'action',
    keywords: ['chart', 'insert', 'visualization', 'graph'],
    aliases: ['graph', 'visualization'],
    description: 'Open chart insertion tools.',
    products: ['common'],
  },
  'checkbox-icon': {
    aliases: ['check-box', 'data-validation-checkbox'],
    category: 'insert',
    description: 'Insert checkboxes into selected spreadsheet cells.',
    keywords: ['checkbox', 'check', 'insert', 'cell', 'sheets', 'data-validation'],
    products: ['sheets'],
    role: 'action',
  },
  'color-wheel-multi-icon': {
    aliases: ['palette', 'color-picker'],
    category: 'formatting',
    description: 'Open a color wheel picker.',
    keywords: ['color', 'wheel', 'palette', 'picker', 'format', 'appearance'],
    products: ['common'],
    role: 'formatting',
  },
  'convert-to-number-icon': {
    aliases: ['number-conversion', 'numeric-conversion', 'to-number'],
    category: 'data',
    description: 'Convert selected values to numbers.',
    keywords: ['sheets', 'convert', 'number', 'numeric', 'type', 'conversion', 'data'],
    products: ['sheets'],
    role: 'action',
  },
  'delete-table-double-icon': {
    aliases: ['remove-table', 'drop-table'],
    category: 'editing',
    description: 'Delete a table from a document.',
    keywords: ['docs', 'delete', 'remove', 'table', 'grid'],
    products: ['docs'],
    role: 'action',
  },
  'class-diagram-class-icon': boardDiagramMetadata('UML class diagram table shape.'),
  'class-diagram-dashed-filled-arrow-connector-icon': boardConnectorMetadata(
    'UML dashed connector with filled arrow marker.',
  ),
  'class-diagram-dashed-open-arrow-connector-icon': boardConnectorMetadata(
    'UML dashed connector with open arrow marker.',
  ),
  'class-diagram-filled-arrow-connector-icon': boardConnectorMetadata(
    'UML connector with filled arrow marker.',
  ),
  'class-diagram-filled-diamond-connector-icon': boardConnectorMetadata(
    'UML connector with filled diamond marker.',
  ),
  'class-diagram-hollow-diamond-connector-icon': boardConnectorMetadata(
    'UML connector with hollow diamond marker.',
  ),
  'class-diagram-interface-icon': boardDiagramMetadata('UML interface diagram table shape.'),
  'component-diagram-assembly-connector-icon': boardDiagramMetadata(
    'UML component assembly connector shape.',
  ),
  'component-diagram-component-box-icon': boardDiagramMetadata('UML component box shape.'),
  'component-diagram-component-icon': boardDiagramMetadata('UML component shape.'),
  'component-diagram-provided-interface-icon': boardDiagramMetadata(
    'UML provided interface shape.',
  ),
  'component-diagram-required-interface-icon': boardDiagramMetadata(
    'UML required interface shape.',
  ),
  'connector-bar-crows-foot-marker-icon': boardConnectorMetadata('Connector bar crow foot marker.'),
  'connector-bar-marker-icon': boardConnectorMetadata('Connector bar marker.'),
  'connector-circle-bar-marker-icon': boardConnectorMetadata('Connector circle bar marker.'),
  'connector-circle-crows-foot-marker-icon': boardConnectorMetadata(
    'Connector circle crow foot marker.',
  ),
  'connector-circle-marker-icon': boardConnectorMetadata('Connector circle marker.'),
  'connector-cross-marker-icon': boardConnectorMetadata('Connector cross marker.'),
  'connector-crows-foot-marker-icon': boardConnectorMetadata('Connector crow foot marker.'),
  'connector-filled-arrow-marker-icon': boardConnectorMetadata('Connector filled arrow marker.'),
  'connector-filled-circle-marker-icon': boardConnectorMetadata('Connector filled circle marker.'),
  'connector-filled-diamond-marker-icon': boardConnectorMetadata(
    'Connector filled diamond marker.',
  ),
  'connector-hollow-diamond-marker-icon': boardConnectorMetadata(
    'Connector hollow diamond marker.',
  ),
  'connector-hollow-triangle-marker-icon': boardConnectorMetadata(
    'Connector hollow triangle marker.',
  ),
  'connector-none-marker-icon': boardConnectorMetadata('Connector without marker.'),
  'connector-open-arrow-marker-icon': boardConnectorMetadata('Connector open arrow marker.'),
  'connector-rounded-elbow-icon': boardConnectorMetadata('Rounded elbow connector.'),
  'connector-swap-markers-icon': boardConnectorMetadata('Swap connector start and end markers.'),
  'connector-x-marker-icon': boardConnectorMetadata('Connector X marker.'),
  'copy-icon': {
    category: 'editing',
    role: 'action',
    keywords: ['copy', 'duplicate', 'clipboard', 'selection', 'content'],
    aliases: ['duplicate', 'clone'],
    description: 'Copy selected content to the clipboard.',
    products: ['common'],
  },
  'data-flow-circle-icon': boardDiagramMetadata('Data flow circle shape.'),
  'data-flow-data-storage1-icon': boardDiagramMetadata('Data flow storage shape.'),
  'data-flow-data-storage2-icon': boardDiagramMetadata('Data flow storage shape with divider.'),
  'data-flow-data-storage3-icon': boardDiagramMetadata('Data flow storage record shape.'),
  'data-flow-rounded-rectangle-icon': boardDiagramMetadata('Data flow rounded rectangle shape.'),
  'data-flow-rounded-square-icon': boardDiagramMetadata('Data flow rounded square shape.'),
  'data-bar-icon': {
    aliases: ['progress-bar', 'conditional-formatting-data-bar'],
    category: 'insert',
    description: 'Insert data bars into selected spreadsheet cells.',
    keywords: ['data', 'bar', 'progress', 'insert', 'cell', 'sheets', 'conditional-formatting'],
    products: ['sheets'],
    role: 'action',
  },
  'date-picker-icon': {
    aliases: ['calendar-cell', 'date-validation'],
    category: 'insert',
    description: 'Insert date pickers into selected spreadsheet cells.',
    keywords: ['date', 'calendar', 'picker', 'insert', 'cell', 'sheets', 'data-validation'],
    products: ['sheets'],
    role: 'action',
  },
  'docs-multi-icon': productMetadata('docs', 'Docs product icon.'),
  'dropdown-list-icon': {
    aliases: ['drop-down-list', 'data-validation-list'],
    category: 'insert',
    description: 'Open dropdown list insertion tools for spreadsheet cells.',
    keywords: ['dropdown', 'list', 'options', 'insert', 'cell', 'sheets', 'data-validation'],
    products: ['sheets'],
    role: 'action',
  },
  'entity-relationship-entity-icon': boardDiagramMetadata('Entity relationship entity table.'),
  'entity-relationship-field-type-icon': boardDiagramMetadata(
    'Entity relationship field type table.',
  ),
  'entity-relationship-full-icon': boardDiagramMetadata('Entity relationship full table.'),
  'entity-relationship-key-field-icon': boardDiagramMetadata(
    'Entity relationship key field table.',
  ),
  'database-function-icon': functionCategoryMetadata('Open database functions.', [
    'data',
    'storage',
  ]),
  'date-function-icon': functionCategoryMetadata('Open date and time functions.', [
    'calendar',
    'clock',
    'time',
  ]),
  'engineering-function-icon': functionCategoryMetadata('Open engineering functions.', [
    'ruler',
    'set-square',
  ]),
  'financial-function-icon': functionCategoryMetadata('Open financial functions.', [
    'currency',
    'money',
  ]),
  'feature-search-icon': {
    aliases: ['command-search', 'capability-search'],
    category: 'system',
    description: 'Search available product features and commands.',
    keywords: ['feature', 'command', 'capability', 'search', 'discover'],
    products: ['common'],
    role: 'action',
  },
  'information-function-icon': functionCategoryMetadata('Open information functions.', ['info']),
  'logical-function-icon': functionCategoryMetadata('Open logical functions.', [
    'boolean',
    'condition',
  ]),
  'lookup-function-icon': functionCategoryMetadata('Open lookup and reference functions.', [
    'reference',
    'search',
  ]),
  'math-function-icon': functionCategoryMetadata('Open math and trigonometry functions.', [
    'radical',
    'trigonometry',
  ]),
  'statistical-function-icon': functionCategoryMetadata('Open statistical functions.', [
    'distribution',
    'statistics',
  ]),
  'text-function-icon': functionCategoryMetadata('Open text functions.', ['string']),
  'formula-accent-icon': formulaMenuMetadata('Open formula accent templates.', [
    'accent',
    'hat',
    'overline',
  ]),
  'formula-bracket-icon': formulaMenuMetadata('Open formula bracket templates.', [
    'bracket',
    'delimiter',
    'parentheses',
  ]),
  'formula-fraction-icon': formulaMenuMetadata('Open formula fraction templates.', [
    'division',
    'fraction',
  ]),
  'formula-function-icon': formulaMenuMetadata('Open formula function templates.', [
    'function',
    'fx',
  ]),
  'formula-integral-icon': formulaMenuMetadata('Open formula integral templates.', [
    'calculus',
    'integral',
  ]),
  'formula-large-operator-icon': formulaMenuMetadata('Open large formula operator templates.', [
    'large-operator',
    'product',
    'summation',
  ]),
  'formula-limit-logarithm-icon': formulaMenuMetadata(
    'Open formula limit and logarithm templates.',
    ['infinity', 'limit', 'logarithm'],
  ),
  'formula-matrix-icon': formulaMenuMetadata('Open formula matrix templates.', ['array', 'matrix']),
  'formula-operator-icon': formulaMenuMetadata('Open formula operator templates.', [
    'operator',
    'plus-minus',
  ]),
  'formula-radical-icon': formulaMenuMetadata('Open formula radical templates.', [
    'radical',
    'root',
    'square-root',
  ]),
  'formula-script-icon': formulaMenuMetadata('Open formula script templates.', [
    'script',
    'subscript',
    'superscript',
  ]),
  'loading-multi-icon': {
    category: 'status',
    role: 'status',
    keywords: ['loading', 'progress', 'spinner', 'status'],
    aliases: ['spinner', 'pending'],
    description: 'Loading status indicator icon.',
    products: ['common'],
  },
  'locate-fixed-icon': {
    aliases: ['focus-object', 'center-selection'],
    category: 'navigation',
    description: 'Locate and focus a fixed object on the canvas.',
    keywords: ['locate', 'focus', 'object', 'canvas', 'target', 'navigation'],
    products: ['common'],
    role: 'navigation',
  },
  'line-dashed-none-icon': lineMarkerMetadata('Dashed line without arrowheads.'),
  'line-double-open-arrow-icon': lineMarkerMetadata('Line with open arrowheads at both ends.'),
  'line-indent-decrease-icon': lineIndentMetadata('Decrease paragraph line indentation.'),
  'line-indent-increase-icon': lineIndentMetadata('Increase paragraph line indentation.'),
  'line-none-icon': lineMarkerMetadata('Line without arrowheads.'),
  'line-open-arrow-icon': lineMarkerMetadata('Line with an open arrowhead.'),
  'object-layers-icon': {
    aliases: ['layers-panel', 'object-list'],
    category: 'layout',
    description: 'Open the panel for managing layered floating objects.',
    keywords: ['layers', 'objects', 'panel', 'manage', 'images', 'shapes', 'floating'],
    products: ['common'],
    role: 'action',
  },
  'pdf-highlight-icon': {
    aliases: ['highlighter', 'marker', 'text-highlight'],
    category: 'formatting',
    description: 'Activate the PDF text highlight annotation tool.',
    keywords: ['pdf', 'highlight', 'annotation', 'text', 'marker', 'formatting'],
    products: ['pdf'],
    role: 'formatting',
  },
  'pdf-multi-icon': productMetadata('pdf', 'PDF product icon.'),
  'configure-tab-icon': tabMetadata('Configure the active view tab.', ['bases']),
  'first-tab-icon': tabMetadata('Set a view as the first tab.', ['bases']),
  'quick-add-icon': {
    aliases: ['smart-add', 'insert-shape'],
    category: 'insert',
    description: 'Toggle quick add tools.',
    keywords: ['quick', 'add', 'insert', 'shape', 'sparkle', 'boards'],
    products: ['boards'],
    role: 'action',
  },
  'rating-icon': {
    aliases: ['rating-cell', 'conditional-formatting-icon-set'],
    category: 'insert',
    description: 'Insert rating or status icons into selected spreadsheet cells.',
    keywords: ['rating', 'status', 'star', 'insert', 'cell', 'sheets', 'conditional-formatting'],
    products: ['sheets'],
    role: 'action',
  },
  'row-height-extra-tall-icon': rowHeightMetadata('Extra tall row height preset.'),
  'row-height-medium-icon': rowHeightMetadata('Medium row height preset.'),
  'row-height-short-icon': rowHeightMetadata('Short row height preset.'),
  'row-height-tall-icon': rowHeightMetadata('Tall row height preset.'),
  'sequence-activation-bar-icon': sequenceLifelineMetadata('Sequence activation bar.'),
  'sequence-actor-lifeline-icon': sequenceLifelineMetadata('Sequence actor lifeline.'),
  'sequence-boundary-lifeline-icon': sequenceLifelineMetadata('Sequence boundary lifeline.'),
  'sequence-collection-lifeline-icon': sequenceLifelineMetadata('Sequence collection lifeline.'),
  'sequence-control-lifeline-icon': sequenceLifelineMetadata('Sequence control lifeline.'),
  'sequence-direct-access-storage-lifeline-icon': sequenceLifelineMetadata(
    'Sequence direct access storage lifeline.',
  ),
  'sequence-entity-lifeline-icon': sequenceLifelineMetadata('Sequence entity lifeline.'),
  'sequence-fragment-icon': boardDiagramMetadata('Sequence fragment table shape.'),
  'sequence-alternative-fragment-icon': boardDiagramMetadata(
    'Sequence alternative fragment table shape.',
  ),
  'sequence-magnetic-disk-lifeline-icon': sequenceLifelineMetadata(
    'Sequence magnetic disk lifeline.',
  ),
  'sequence-object-lifeline-icon': sequenceLifelineMetadata('Sequence object lifeline.'),
  'shape-icon': {
    category: 'insert',
    role: 'action',
    keywords: ['shape', 'insert', 'drawing', 'object'],
    aliases: ['drawing'],
    description: 'Open shape insertion tools.',
    products: ['common'],
  },
  'shape-format-setting-icon': {
    category: 'formatting',
    role: 'formatting',
    keywords: ['shape', 'format', 'setting', 'style', 'appearance'],
    aliases: ['format-settings', 'shape-settings'],
    description: 'Open shape format settings.',
    products: ['common'],
  },
  'shape-merge-icon': {
    category: 'editing',
    role: 'action',
    keywords: ['shape', 'merge', 'boolean', '合并形状'],
    aliases: ['merge-shapes', 'boolean-operations'],
    description: 'Open boolean operations for selected shapes.',
    products: ['slides', 'boards'],
  },
  'shape-union-icon': {
    category: 'editing',
    role: 'action',
    keywords: ['shape', 'merge', 'boolean', 'union', '联合'],
    aliases: ['unite-shapes'],
    description: 'Unite selected shapes into one continuous region.',
    products: ['slides', 'boards'],
  },
  'shape-combine-icon': {
    category: 'editing',
    role: 'action',
    keywords: ['shape', 'merge', 'boolean', 'combine', 'xor', '组合'],
    aliases: ['exclude-overlap', 'symmetric-difference'],
    description: 'Combine selected shapes and remove overlapping regions.',
    products: ['slides', 'boards'],
  },
  'shape-fragment-icon': {
    category: 'editing',
    role: 'action',
    keywords: ['shape', 'merge', 'boolean', 'fragment', '拆分'],
    aliases: ['split-shapes'],
    description: 'Split selected shapes into separate overlapping and non-overlapping regions.',
    products: ['slides', 'boards'],
  },
  'shape-intersect-icon': {
    category: 'editing',
    role: 'action',
    keywords: ['shape', 'merge', 'boolean', 'intersect', '相交'],
    aliases: ['intersection', 'shared-region'],
    description: 'Keep only the region shared by selected shapes.',
    products: ['slides', 'boards'],
  },
  'shape-subtract-icon': {
    category: 'editing',
    role: 'action',
    keywords: ['shape', 'merge', 'boolean', 'subtract', '剪除'],
    aliases: ['difference', 'subtract-shapes'],
    description: 'Remove the other selected shapes from the primary shape.',
    products: ['slides', 'boards'],
  },
  'smart-art-icon': {
    aliases: ['smart-diagram', 'visual-diagram'],
    category: 'insert',
    description: 'Open SmartArt insertion tools.',
    keywords: ['smart', 'art', 'insert', 'process', 'hierarchy', 'slides'],
    products: ['slides'],
    role: 'action',
  },
  'shrink-to-fit-icon': {
    aliases: ['fit-text', 'shrink-text'],
    category: 'formatting',
    description: 'Shrink cell text to fit within the available width.',
    keywords: ['sheets', 'cell', 'text', 'shrink', 'fit', 'format'],
    products: ['sheets'],
    role: 'formatting',
  },
  'sheets-multi-icon': productMetadata('sheets', 'Sheets product icon.'),
  'slides-multi-icon': productMetadata('slides', 'Slides product icon.'),
  'status-diagram-final-state-icon': boardDiagramMetadata('Status final state shape.'),
  'status-diagram-initial-state-icon': boardDiagramMetadata('Status initial state shape.'),
  'status-diagram-state-bar-icon': boardDiagramMetadata('Status state bar shape.'),
  'stroke-size1-icon': strokeSizeMetadata('Stroke size preset 1.'),
  'stroke-size2-icon': strokeSizeMetadata('Stroke size preset 2.'),
  'stroke-size3-icon': strokeSizeMetadata('Stroke size preset 3.'),
  'stroke-size4-icon': strokeSizeMetadata('Stroke size preset 4.'),
  'stroke-size5-icon': strokeSizeMetadata('Stroke size preset 5.'),
  'table-border-color-double-icon': {
    aliases: ['border-color', 'pen-color'],
    category: 'formatting',
    description: 'Set table border color with a pencil and a color indicator.',
    keywords: ['table', 'border', 'color', 'pen', 'stroke', '表格', '边框颜色'],
    products: ['docs', 'sheets', 'slides'],
    role: 'formatting',
  },
  'table-border-style-dashed-icon': tableBorderMetadata('Table dashed border style.'),
  'table-border-style-dotted-icon': tableBorderMetadata('Table dotted border style.'),
  'table-border-style-icon': tableBorderMetadata('Open table border style menu.'),
  'table-border-style-solid-icon': tableBorderMetadata('Table solid border style.'),
  'table-border-width-icon': tableBorderMetadata('Open table border width menu.'),
  'univer-cli-icon': {
    category: 'brand',
    role: 'product',
    keywords: ['univer', 'cli', 'brand', 'application', 'command line'],
    aliases: ['command-line', 'terminal'],
    description: 'Univer CLI brand icon.',
    products: ['univer'],
  },
} satisfies Record<string, IconMetadata>

const chartFeatureIconNames = new Set([
  'area-chart-icon',
  'bar-chart-icon',
  'boxplot-icon',
  'bubble-icon',
  'candlestick-chart-icon',
  'chord-chart-icon',
  'cloud-outline-icon',
  'column-chart-icon',
  'combo-chart-icon',
  'exponential-icon',
  'funnel-icon',
  'gauge-chart-icon',
  'heatmap-icon',
  'histogram-chart-icon',
  'linear-icon',
  'line-chart-icon',
  'logarithmic-icon',
  'moving-average-icon',
  'pie-chart-icon',
  'polynomial-icon',
  'power-line-icon',
  'radar-chart-icon',
  'relationship-icon',
  'sankey-icon',
  'scatter-chart-icon',
  'sunburst-chart-icon',
  'treemap-chart-icon',
  'waterfall-chart-icon',
])

const categoryMatchers: Array<{ category: IconCategory; terms: string[] }> = [
  { category: 'brand', terms: ['app'] },
  { category: 'collaboration', terms: ['comment', 'live', 'note', 'reply', 'share'] },
  {
    category: 'currency',
    terms: ['dollar', 'dong', 'euro', 'rial', 'rmb', 'rouble', 'rupiah', 'won', 'zloty'],
  },
  { category: 'data', terms: ['database', 'filter', 'funnel', 'pivot', 'sort', 'validation'] },
  { category: 'document', terms: ['doc', 'docs', 'document', 'header', 'footer', 'text'] },
  { category: 'editing', terms: ['copy', 'cut', 'delete', 'paste', 'redo', 'restore', 'undo'] },
  {
    category: 'formatting',
    terms: [
      'align',
      'bold',
      'border',
      'color',
      'font',
      'italic',
      'strikethrough',
      'subscript',
      'superscript',
      'underline',
    ],
  },
  {
    category: 'formula',
    terms: ['function', 'fx', 'percent'],
  },
  { category: 'insert', terms: ['add', 'create', 'import', 'insert'] },
  {
    category: 'layout',
    terms: ['column', 'freeze', 'grid', 'height', 'merge', 'row', 'split', 'width'],
  },
  { category: 'navigation', terms: ['arrow', 'down', 'dropdown', 'left', 'right', 'up'] },
  { category: 'presentation', terms: ['slide', 'slideshow', 'transition'] },
  {
    category: 'product',
    terms: ['bases', 'boards', 'docs', 'multi', 'sdk', 'sheets', 'slides', 'univer'],
  },
  { category: 'shape', terms: ['callout', 'connector', 'flow', 'plaque', 'shape', 'star'] },
  { category: 'spreadsheet', terms: ['autofill', 'cell', 'sheet', 'spreadsheet', 'xlsx'] },
  {
    category: 'status',
    terms: [
      'correct',
      'error',
      'exclamation',
      'hide',
      'info',
      'mistake',
      'progress',
      'signal',
      'success',
      'warn',
      'warning',
    ],
  },
  {
    category: 'system',
    terms: [
      'calendar',
      'clock',
      'code',
      'download',
      'export',
      'folder',
      'help',
      'keyboard',
      'lock',
      'menu',
      'print',
      'resources',
      'search',
      'settings',
      'upload',
    ],
  },
  { category: 'view', terms: ['eye', 'fullscreen', 'hide', 'show', 'toolbar', 'zoom'] },
]

const categoryKeywords: Record<IconCategory, string[]> = {
  brand: ['brand', 'application', 'product', 'logo'],
  chart: ['chart', 'graph', 'visualization', 'analytics'],
  collaboration: ['collaboration', 'sharing', 'annotation', 'review'],
  currency: ['currency', 'money', 'exchange', 'symbol'],
  data: ['data', 'table', 'filtering', 'organization'],
  document: ['document', 'text', 'page', 'writing'],
  editing: ['edit', 'editing', 'command', 'content'],
  formatting: ['format', 'style', 'appearance', 'typography'],
  formula: ['formula', 'calculation', 'number', 'function'],
  insert: ['insert', 'add', 'create', 'new'],
  layout: ['layout', 'structure', 'arrangement', 'sizing'],
  navigation: ['navigation', 'direction', 'movement', 'arrow'],
  presentation: ['presentation', 'slide', 'deck', 'slideshow'],
  product: ['product', 'brand', 'application', 'module'],
  shape: ['shape', 'drawing', 'diagram', 'object'],
  spreadsheet: ['spreadsheet', 'sheet', 'cell', 'workbook'],
  status: ['status', 'state', 'feedback', 'indicator'],
  system: ['system', 'utility', 'tool', 'operation'],
  view: ['view', 'visibility', 'display', 'preview'],
}

const aliasByToken: Record<string, string[]> = {
  add: ['plus', 'new'],
  arrow: ['direction'],
  chart: ['graph', 'visualization'],
  close: ['dismiss', 'remove'],
  column: ['field'],
  copy: ['duplicate', 'clone'],
  delete: ['remove', 'trash'],
  doc: ['document'],
  docs: ['documents'],
  down: ['bottom'],
  export: ['download'],
  filter: ['funnel'],
  left: ['previous'],
  link: ['url', 'hyperlink'],
  multi: ['color', 'brand'],
  redo: ['repeat'],
  right: ['next'],
  row: ['record'],
  search: ['find', 'lookup'],
  sheet: ['spreadsheet'],
  sheets: ['spreadsheets'],
  slide: ['presentation'],
  slides: ['presentations'],
  undo: ['revert'],
  up: ['top'],
  xlsx: ['excel', 'workbook'],
}

export function createIconMetadata(iconName: string, group: string): IconMetadata {
  const explicit = explicitIconMetadata[iconName as keyof typeof explicitIconMetadata]

  if (explicit) {
    return explicit
  }

  if (chartFeatureIconNames.has(iconName)) {
    return chartFeatureMetadata(iconName)
  }

  const tokens = getNameTokens(iconName)
  const category = inferCategory(tokens, group)
  const role = inferRole(tokens, category)
  const products = inferProducts(tokens, category)
  const aliases = unique(tokens.flatMap((token) => aliasByToken[token] ?? []))
  const keywords = unique([
    ...tokens,
    ...categoryKeywords[category],
    role,
    ...products.filter((product) => product !== 'common'),
  ])

  return {
    aliases,
    category,
    description: createDescription(tokens, category, role),
    keywords,
    products,
    role,
  }
}

function editorIcons(
  product: IconProduct,
  category: IconCategory,
  role: IconRole,
  entries: Record<string, [description: string, keyword: string]>,
): Record<string, IconMetadata> {
  return Object.fromEntries(
    Object.entries(entries).map(([name, [description, keyword]]) => [
      name,
      {
        aliases: [],
        category,
        description,
        keywords: [...getNameTokens(name.replace('-double-icon', '-icon')), keyword],
        products: [product],
        role,
      },
    ]),
  )
}

function productMetadata(product: IconProduct, description: string): IconMetadata {
  return {
    aliases: product === 'sheets' ? ['spreadsheet', 'workbook'] : [],
    category: 'brand',
    description,
    keywords: ['product', product, 'brand', 'application'],
    products: [product],
    role: 'product',
  }
}

function tabMetadata(description: string, products: IconProduct[]): IconMetadata {
  return {
    aliases: ['view-tab'],
    category: 'navigation',
    description,
    keywords: unique(['view', 'tab', 'navigation', 'settings', ...products]),
    products,
    role: 'action',
  }
}

function rowHeightMetadata(description: string): IconMetadata {
  return {
    aliases: ['record-height', 'row-size'],
    category: 'layout',
    description,
    keywords: ['bases', 'row', 'height', 'record', 'layout', 'size'],
    products: ['bases'],
    role: 'layout',
  }
}

function tableBorderMetadata(description: string): IconMetadata {
  return {
    aliases: ['border-format'],
    category: 'formatting',
    description,
    keywords: ['docs', 'table', 'border', 'style', 'width', 'format'],
    products: ['docs'],
    role: 'formatting',
  }
}

function lineIndentMetadata(description: string): IconMetadata {
  return {
    aliases: ['paragraph-indent', 'text-indent'],
    category: 'formatting',
    description,
    keywords: ['docs', 'line', 'indent', 'paragraph', 'text', 'format'],
    products: ['docs'],
    role: 'formatting',
  }
}

function functionCategoryMetadata(description: string, aliases: string[]): IconMetadata {
  return {
    aliases,
    category: 'formula',
    description,
    keywords: unique([
      'sheets',
      'formula',
      'function',
      'function-category',
      'function-menu',
      ...aliases,
    ]),
    products: ['sheets'],
    role: 'action',
  }
}

function formulaMenuMetadata(description: string, aliases: string[]): IconMetadata {
  return {
    aliases,
    category: 'formula',
    description,
    keywords: unique([
      'docs',
      'latex',
      'formula',
      'formula-menu',
      'equation',
      'template',
      ...aliases,
    ]),
    products: ['docs'],
    role: 'action',
  }
}

function strokeSizeMetadata(description: string): IconMetadata {
  return {
    aliases: ['line-width', 'brush-size', 'pen-size'],
    category: 'formatting',
    description,
    keywords: ['stroke-size', 'stroke', 'width', 'line', 'brush', 'pen', 'format', 'size'],
    products: ['common'],
    role: 'formatting',
  }
}

function lineMarkerMetadata(description: string): IconMetadata {
  return {
    aliases: ['connector', 'diagram-line'],
    category: 'shape',
    description,
    keywords: ['diagram', 'line', 'connector', 'arrow', 'shape', 'boards', 'slides'],
    products: ['boards', 'slides'],
    role: 'object',
  }
}

function boardConnectorMetadata(description: string): IconMetadata {
  return {
    aliases: ['line', 'connector-marker', 'diagram-connector'],
    category: 'shape',
    description,
    keywords: ['diagram', 'line', 'connector', 'marker', 'arrow', 'boards', 'slides', 'shape'],
    products: ['boards', 'slides'],
    role: 'object',
  }
}

function boardDiagramMetadata(description: string): IconMetadata {
  return {
    aliases: ['diagram', 'board-shape'],
    category: 'shape',
    description,
    keywords: ['diagram', 'shape', 'boards', 'slides', 'uml', 'table', 'object'],
    products: ['boards', 'slides'],
    role: 'object',
  }
}

function sequenceLifelineMetadata(description: string): IconMetadata {
  return {
    aliases: ['uml', 'lifeline', 'sequence-diagram'],
    category: 'shape',
    description,
    keywords: ['diagram', 'sequence', 'lifeline', 'line', 'connector', 'uml', 'boards', 'slides'],
    products: ['boards', 'slides'],
    role: 'object',
  }
}

function chartFeatureMetadata(iconName: string): IconMetadata {
  const tokens = getNameTokens(iconName)

  return {
    aliases: tokens.includes('cloud')
      ? ['graph', 'visualization', 'wordcloud', 'word cloud']
      : ['graph', 'visualization'],
    category: 'chart',
    description: `${createLabel(tokens)} chart feature icon.`,
    keywords: unique([...tokens, ...categoryKeywords.chart, 'chart', 'type', 'trendline']),
    products: ['sheets', 'slides'],
    role: 'object',
  }
}

function getNameTokens(iconName: string) {
  return iconName
    .replace(/-icon$/, '')
    .split('-')
    .filter((token) => token.length > 0)
}

function inferCategory(tokens: string[], group: string): IconCategory {
  if (group === 'double') {
    return tokens.some((token) => ['border', 'color', 'format'].includes(token))
      ? 'formatting'
      : 'spreadsheet'
  }

  if (tokens[0] === 'shape' && tokens.length > 1) {
    return 'shape'
  }

  return (
    categoryMatchers.find((matcher) => tokens.some((token) => matcher.terms.includes(token)))
      ?.category ?? 'system'
  )
}

function inferRole(tokens: string[], category: IconCategory): IconRole {
  if (category === 'brand' || category === 'product') {
    return 'product'
  }

  if (category === 'status') {
    return 'status'
  }

  if (category === 'chart' || category === 'shape' || category === 'document') {
    return 'object'
  }

  if (category === 'formatting') {
    return 'formatting'
  }

  if (category === 'layout') {
    return 'layout'
  }

  if (
    category === 'currency' ||
    category === 'data' ||
    category === 'formula' ||
    category === 'spreadsheet'
  ) {
    return 'data'
  }

  if (
    category === 'navigation' ||
    tokens.some((token) => ['arrow', 'left', 'right', 'up', 'down'].includes(token))
  ) {
    return 'navigation'
  }

  return 'action'
}

function inferProducts(tokens: string[], category: IconCategory): IconProduct[] {
  if (tokens.some((token) => ['bases', 'database'].includes(token))) {
    return ['bases']
  }

  if (tokens.includes('boards')) {
    return ['boards']
  }

  if (tokens.includes('pdf')) {
    return ['pdf']
  }

  if (tokens.some((token) => ['doc', 'docs', 'document'].includes(token))) {
    return ['docs']
  }

  if (
    tokens.some((token) => ['sheet', 'sheets', 'xlsx'].includes(token)) ||
    category === 'spreadsheet'
  ) {
    return ['sheets']
  }

  if (
    tokens.some((token) => ['slide', 'slides', 'slideshow', 'transition'].includes(token)) ||
    category === 'presentation'
  ) {
    return ['slides']
  }

  if (tokens.some((token) => ['univer', 'sdk'].includes(token))) {
    return ['univer']
  }

  return ['common']
}

function createDescription(tokens: string[], category: IconCategory, role: IconRole) {
  const label = createLabel(tokens)

  if (role === 'action') {
    return `${label} action icon for ${category} workflows.`
  }

  if (role === 'object') {
    return `${label} object icon for ${category} content.`
  }

  if (role === 'status') {
    return `${label} status indicator icon.`
  }

  return `${label} icon for ${category} workflows.`
}

function createLabel(tokens: string[]) {
  return tokens.map((token) => token.charAt(0).toUpperCase() + token.slice(1)).join(' ')
}

function unique<T>(items: T[]) {
  return [...new Set(items)]
}
