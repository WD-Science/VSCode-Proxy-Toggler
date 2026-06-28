const vscode = require("vscode");

function activate(context) {
  // Создаем кнопку в статус-баре
  const statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Right,
    100,
  );
  statusBarItem.command = "proxy-toggler.toggle";
  context.subscriptions.push(statusBarItem);

  // Функция обновления внешнего вида кнопки
  function updateStatusBar() {
    const httpConfig = vscode.workspace.getConfiguration("http");
    const currentProxy = httpConfig.get("proxy") || "";

    if (currentProxy.trim() !== "") {
      statusBarItem.text = "$(check) Proxy: ON";
      statusBarItem.tooltip = `Прокси активен: ${currentProxy}. Нажмите, чтобы отключить.`;
      statusBarItem.color = "#4ec9b0";
    } else {
      statusBarItem.text = "$(circle-slash) Proxy: OFF";
      statusBarItem.tooltip = "Прокси отключен. Нажмите, чтобы включить.";
      statusBarItem.color = undefined;
    }
    statusBarItem.show();
  }

  // Функция, которая предлагает перезагрузить окно
  async function promptReload(message) {
    const action = "Перезагрузить сейчас";
    const selection = await vscode.window.showInformationMessage(
      message,
      action,
    );

    if (selection === action) {
      // Вызываем встроенную команду VS Code для перезагрузки окна
      await vscode.commands.executeCommand("workbench.action.reloadWindow");
    }
  }

  // Регистрируем саму команду клика
  let disposable = vscode.commands.registerCommand(
    "proxy-toggler.toggle",
    async () => {
      const httpConfig = vscode.workspace.getConfiguration("http");
      const togglerConfig = vscode.workspace.getConfiguration("proxyToggler");

      const currentProxy = httpConfig.get("proxy") || "";
      const savedProxy = togglerConfig.get("savedProxy") || "";

      if (currentProxy.trim() !== "") {
        // Очищаем прокси глобально (1)
        await httpConfig.update("proxy", "", 1);
        updateStatusBar();
        // Предлагаем перезагрузку
        await promptReload(
          "Прокси очищен! Перезапустить VS Code для применения настроек?",
        );
      } else {
        if (!savedProxy) {
          vscode.window.showErrorMessage(
            "Сначала укажите адрес в настройках proxyToggler.savedProxy!",
          );
          return;
        }
        // Устанавливаем прокси глобально (1)
        await httpConfig.update("proxy", savedProxy, 1);
        updateStatusBar();
        // Предлагаем перезагрузку
        await promptReload(
          "Прокси успешно установлен! Перезапустить VS Code для применения настроек?",
        );
      }
    },
  );

  context.subscriptions.push(disposable);

  context.subscriptions.push(
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration("http.proxy")) {
        updateStatusBar();
      }
    }),
  );

  // Отрисовываем кнопку сразу при загрузке скрипта
  updateStatusBar();
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
};
