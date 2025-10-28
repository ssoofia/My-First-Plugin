const vscode = require('vscode');

function activate(context) {
    console.log('Plugin is activated!');

    let countLinesCommand = vscode.commands.registerCommand('simple-motivator.countLines', function() {
        const editor = vscode.window.activeTextEditor;
        
        if (editor) {
            const lines = editor.document.lineCount;
            const fileName = editor.document.fileName.split('/').pop();
            
            vscode.window.showInformationMessage(
                `Файл "${fileName}": ${lines} строк`
            );
        } else {
            vscode.window.showWarningMessage('Откройте файл для подсчета строк');
        }
    });

    let motivateCommand = vscode.commands.registerCommand('simple-motivator.motivate', function() {
        const messages = [
            "Отличная работа! Продолжай в том же духе!",
            "Ты справляешься! Еще немного и будет готово!",
            "Продуктивность на высоте! Так держать!",
            "Ты близок к цели!",
            "Пора отдохнуть 5 минут и вернуться с новыми силами!",
            "Сделай перерыв, разомнись!",
            "Фокус и концентрация!"
        ];
        
        const randomIndex = Math.floor(Math.random() * messages.length);
        const randomMessage = messages[randomIndex];
        
        vscode.window.showInformationMessage(randomMessage);
    });

    context.subscriptions.push(countLinesCommand, motivateCommand);
}

function deactivate() {
    console.log('Plugin is deactivated');
}

module.exports = {
    activate,
    deactivate
};