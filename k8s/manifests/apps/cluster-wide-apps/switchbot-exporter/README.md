# SwitchBot Thermometer Exporter

[ prometheus-switchbot-exporter ](https://github.com/maron-gt123/prometheus-switchbot-exporter) をKubernetes上にデプロイするためのマニフェストです。

## 概要

SwitchBot Thermometer Exporterを `monitoring` Namespaceにデプロイします。

Deployment、Service、ServiceMonitorなどのマニフェストは、GitHubリポジトリからKustomizeのリモート参照で取得します。

## Secretの作成・更新

SwitchBotの設定ファイル `config.yml` は、内部NASで管理しています。

以下のコマンドを実行して、NASから設定ファイルを取得し、Kubernetes Secretを作成・更新してください。

```bash
curl -fsSL http://nas.mcnet/k8s/Switchbot/config.yml | \
kubectl create secret generic switchbot-thermometer-config \
  --namespace monitoring \
  --from-file=config.yml=/dev/stdin \
  --dry-run=client -o yaml | kubectl apply -f -
```

### コマンドの処理内容

1. NASから `config.yml` をダウンロード
2. `switchbot-thermometer-config` というSecretを生成
3. `monitoring` NamespaceにSecretを適用
4. 既存のSecretが存在する場合は内容を更新

### 注意事項

- `config.yml` にはSwitchBot APIのToken、Secret、デバイス情報を設定してください。
- Secretを作成する前にExporterのPodを起動すると、正常に起動できない場合があります。
- 認証情報を含む設定ファイルはGitHubにコミットしないでください。

## デプロイ

Secretを作成した後、以下のコマンドでKustomizeを適用します。

```bash
kubectl apply -k .
```

