"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
function activate(context) {
    console.log('Text2Frame Language Support is now active!');
    // Register completion provider
    const completionProvider = vscode.languages.registerCompletionItemProvider('text2frame', {
        provideCompletionItems(document, position) {
            const completions = [];
            // Face tag
            const faceTag = new vscode.CompletionItem('Face: Actor1(0)', vscode.CompletionItemKind.Keyword);
            faceTag.detail = '顔グラフィック設定';
            faceTag.documentation = new vscode.MarkdownString('顔グラフィックを設定します\n\n例: `<Face: Actor1(0)>`');
            faceTag.insertText = 'Face: Actor1(0)';
            completions.push(faceTag);
            // WindowPosition tag
            const wpTag = new vscode.CompletionItem('WindowPosition: Bottom', vscode.CompletionItemKind.Keyword);
            wpTag.detail = 'ウィンドウ位置設定';
            wpTag.documentation = new vscode.MarkdownString('ウィンドウ位置を設定します\n\n例: `<WindowPosition: Top|Middle|Bottom>`');
            wpTag.insertText = 'WindowPosition: Bottom';
            completions.push(wpTag);
            // Background tag
            const bgTag = new vscode.CompletionItem('Background: Window', vscode.CompletionItemKind.Keyword);
            bgTag.detail = '背景設定';
            bgTag.documentation = new vscode.MarkdownString('背景を設定します\n\n例: `<Background: Window|Dim|Transparent>`');
            bgTag.insertText = 'Background: Window';
            completions.push(bgTag);
            // Name tag
            const nameTag = new vscode.CompletionItem('Name: ', vscode.CompletionItemKind.Keyword);
            nameTag.detail = '名前設定';
            nameTag.documentation = new vscode.MarkdownString('名前を設定します\n\n例: `<Name: キャラクター名>`');
            nameTag.insertText = new vscode.SnippetString('Name: $1');
            completions.push(nameTag);
            // ShowChoices
            const choiceTag = new vscode.CompletionItem('ShowChoices: Window, Right, 1, 2', vscode.CompletionItemKind.Keyword);
            choiceTag.detail = '選択肢の表示';
            choiceTag.documentation = new vscode.MarkdownString('選択肢を表示します\n\n例: `<ShowChoices: Window, Right, 1, 2>`');
            choiceTag.insertText = 'ShowChoices: Window, Right, 1, 2';
            completions.push(choiceTag);
            // When
            const whenTag = new vscode.CompletionItem('When: ', vscode.CompletionItemKind.Keyword);
            whenTag.detail = '選択肢の分岐';
            whenTag.documentation = new vscode.MarkdownString('選択肢の分岐を定義します\n\n例: `<When: はい>`');
            whenTag.insertText = new vscode.SnippetString('When: $1');
            completions.push(whenTag);
            // End
            const endTag = new vscode.CompletionItem('End', vscode.CompletionItemKind.Keyword);
            endTag.detail = '分岐の終了';
            endTag.documentation = new vscode.MarkdownString('分岐を終了します');
            endTag.insertText = 'End';
            completions.push(endTag);
            // PlayBGM
            const bgmTag = new vscode.CompletionItem('PlayBGM: ', vscode.CompletionItemKind.Keyword);
            bgmTag.detail = 'BGMの演奏';
            bgmTag.documentation = new vscode.MarkdownString('BGMを演奏します\n\n例: `<PlayBGM: Castle1>`');
            bgmTag.insertText = new vscode.SnippetString('PlayBGM: $1');
            completions.push(bgmTag);
            // PlaySE
            const seTag = new vscode.CompletionItem('PlaySE: ', vscode.CompletionItemKind.Keyword);
            seTag.detail = 'SEの演奏';
            seTag.documentation = new vscode.MarkdownString('SEを演奏します\n\n例: `<PlaySE: Attack1>`');
            seTag.insertText = new vscode.SnippetString('PlaySE: $1');
            completions.push(seTag);
            // Wait
            const waitTag = new vscode.CompletionItem('Wait: 60', vscode.CompletionItemKind.Keyword);
            waitTag.detail = 'ウェイト';
            waitTag.documentation = new vscode.MarkdownString('ウェイトを設定します\n\n例: `<Wait: 60>` (フレーム数)');
            waitTag.insertText = new vscode.SnippetString('Wait: ${1:60}');
            completions.push(waitTag);
            // Comment block
            const commentTag = new vscode.CompletionItem('comment', vscode.CompletionItemKind.Snippet);
            commentTag.detail = 'コメントブロック';
            commentTag.insertText = new vscode.SnippetString('comment>\n$0\n</comment');
            commentTag.documentation = new vscode.MarkdownString('コメントブロックを挿入します');
            completions.push(commentTag);
            // Script block
            const scriptTag = new vscode.CompletionItem('script', vscode.CompletionItemKind.Snippet);
            scriptTag.detail = 'スクリプトブロック';
            scriptTag.insertText = new vscode.SnippetString('script>\n$0\n</script');
            scriptTag.documentation = new vscode.MarkdownString('JavaScriptコードを挿入します');
            completions.push(scriptTag);
            return completions;
        }
    }, '<' // Trigger completion when '<' is typed
    );
    // Register hover provider
    const hoverProvider = vscode.languages.registerHoverProvider('text2frame', {
        provideHover(document, position, token) {
            const range = document.getWordRangeAtPosition(position, /<([^>]+)>/);
            if (!range) {
                return;
            }
            const word = document.getText(range);
            const tagHelp = getTagHelp(word);
            if (tagHelp) {
                return new vscode.Hover(tagHelp);
            }
        }
    });
    // Register diagnostic provider
    const diagnosticCollection = vscode.languages.createDiagnosticCollection('text2frame');
    if (vscode.window.activeTextEditor) {
        updateDiagnostics(vscode.window.activeTextEditor.document, diagnosticCollection);
    }
    context.subscriptions.push(completionProvider, hoverProvider, diagnosticCollection, vscode.window.onDidChangeActiveTextEditor((editor) => {
        if (editor) {
            updateDiagnostics(editor.document, diagnosticCollection);
        }
    }), vscode.workspace.onDidChangeTextDocument((e) => {
        if (e.document.languageId === 'text2frame') {
            updateDiagnostics(e.document, diagnosticCollection);
        }
    }));
}
function getTagHelp(tag) {
    const tagMap = {
        '<Face': '顔グラフィックを設定します\n\n**使用例:**\n```\n<Face: Actor1(0)>\n今日も一日がんばるぞい！\n```',
        '<WindowPosition': 'ウィンドウ位置を設定します\n\n**使用例:**\n```\n<WindowPosition: Top>  (上)\n<WindowPosition: Middle>  (中)\n<WindowPosition: Bottom>  (下)\n```',
        '<Background': '背景を設定します\n\n**使用例:**\n```\n<Background: Window>  (ウィンドウ)\n<Background: Dim>  (暗く)\n<Background: Transparent>  (透明)\n```',
        '<Name': '名前を設定します\n\n**使用例:**\n```\n<Name: キャラクター名>\n台詞テキスト\n```',
        '<ShowChoices': '選択肢を表示します\n\n**使用例:**\n```\n<ShowChoices: Window, Right, 1, 2>\n<When: はい>\n...\n<When: いいえ>\n...\n<End>\n```',
        '<PlayBGM': 'BGMを演奏します\n\n**使用例:**\n```\n<PlayBGM: Castle1>\n<PlayBGM: Castle2, 50, 80, 30>  (音量, ピッチ, 位相)\n```',
        '<PlaySE': 'SEを演奏します\n\n**使用例:**\n```\n<PlaySE: Attack1>\n<PlaySE: Attack2, 50, 80, 30>  (音量, ピッチ, 位相)\n```',
        '<wait': 'ウェイトを設定します\n\n**使用例:**\n```\n<wait: 60>  (60フレーム = 1秒)\n```',
        '<Switch': 'スイッチを操作します\n\n**使用例:**\n```\n<Switch: 1, ON>\n<Switch: 1-10, OFF>\n```',
        '<If': '条件分岐を設定します\n\n**使用例:**\n```\n<If: Switch[1], ON>\n...\n<Else>\n...\n<End>\n```',
        '<comment': 'コメントブロックを作成します\n\n**使用例:**\n```\n<comment>\nここにコメントを書きます\n</comment>\n```',
        '<script': 'JavaScriptコードを実行します\n\n**使用例:**\n```\n<script>\nconsole.log("Hello!");\n</script>\n```'
    };
    // Check if tag starts with any key in tagMap
    for (const key in tagMap) {
        if (tag.startsWith(key)) {
            return new vscode.MarkdownString(tagMap[key]);
        }
    }
}
function updateDiagnostics(document, collection) {
    if (document.languageId !== 'text2frame') {
        return;
    }
    const diagnostics = [];
    for (let i = 0; i < document.lineCount; i++) {
        const line = document.lineAt(i);
        const text = line.text;
        // Check for unclosed angle brackets in tags
        const openBrackets = (text.match(/</g) || []).length;
        const closeBrackets = (text.match(/>/g) || []).length;
        if (openBrackets > closeBrackets) {
            const range = new vscode.Range(i, 0, i, text.length);
            const diagnostic = new vscode.Diagnostic(range, 'タグが閉じられていません', vscode.DiagnosticSeverity.Error);
            diagnostics.push(diagnostic);
        }
        else if (closeBrackets > openBrackets) {
            const range = new vscode.Range(i, 0, i, text.length);
            const diagnostic = new vscode.Diagnostic(range, '閉じ括弧が多すぎます', vscode.DiagnosticSeverity.Error);
            diagnostics.push(diagnostic);
        }
        // Check for empty tags
        if (/<\s*>/.test(text)) {
            const match = text.match(/<\s*>/);
            if (match && match.index !== undefined) {
                const range = new vscode.Range(i, match.index, i, match.index + match[0].length);
                const diagnostic = new vscode.Diagnostic(range, '空のタグは使用できません', vscode.DiagnosticSeverity.Warning);
                diagnostics.push(diagnostic);
            }
        }
    }
    collection.set(document.uri, diagnostics);
}
function deactivate() { }
//# sourceMappingURL=extension_old.js.map