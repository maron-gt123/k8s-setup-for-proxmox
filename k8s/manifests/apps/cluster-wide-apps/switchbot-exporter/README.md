# SwitchBot Exporters

SwitchBotの各種デバイス情報をPrometheusで監視するためのExporterを、Kubernetes上にデプロイするためのマニフェストです。

## 概要

以下のSwitchBot Exporterを `monitoring` Namespaceにデプロイします。

| Exporter | 用途 |
|---|---|
| Thermometer Exporter | SwitchBot温湿度計などの温湿度情報を取得 |
| Smart Plug Exporter | SwitchBotスマートプラグの電力・消費電力量などの情報を取得 |

Deployment、Service、ServiceMonitorなどのKubernetesマニフェストは、それぞれのGitHubリポジトリからKustomizeのリモート参照を利用して取得します。

## Secretの作成・更新

各Exporterの設定ファイル `config.yml` は、内部NASで管理しています。

以下のコマンドを実行し、NASから設定ファイルを取得して、Kubernetes Secretを作成または更新してください。

### Thermometer Exporter

```bash
curl -fsSL http://nas.mcnet/k8s/Switchbot/thermometer-config.yml | \
kubectl create secret generic switchbot-thermometer-config \
  --namespace monitoring \
  --from-file=config.yml=/dev/stdin \
  --dry-run=client -o yaml | kubectl apply -f -
```

### Smart Plug Exporter

```bash
curl -fsSL http://nas.mcnet/k8s/Switchbot/smart-plug-config.yml | \
kubectl create secret generic switchbot-smart-plug-config \
  --namespace monitoring \
  --from-file=config.yml=/dev/stdin \
  --dry-run=client -o yaml | kubectl apply -f -
```

### コマンドの処理内容

1. 内部NASから各Exporterの `config.yml` を取得
2. 対応する名前のKubernetes Secretを生成
3. `monitoring` NamespaceにSecretを適用
4. 既存のSecretが存在する場合は、その内容を更新

### 注意事項

- 各 `config.yml` にはSwitchBot APIのToken、Secret、対象デバイス情報などを設定してください。
- Thermometer ExporterとSmart Plug Exporterでは、それぞれ異なるSecretを使用します。
- ExporterのPodを起動する前に、対応するSecretを作成してください。
- Secretの更新後、必要に応じて対象ExporterのPodを再起動してください。
- 認証情報を含む設定ファイルはGitHubリポジトリにコミットしないでください。

## デプロイ

必要なSecretを作成した後、以下のコマンドでKustomizeを適用します。

```bash
kubectl apply -k .
```

これにより、各ExporterのKubernetesマニフェストが適用され、SwitchBotデバイスの監視環境がデプロイされます。