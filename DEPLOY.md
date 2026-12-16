# 公网部署说明

这个目录本身已经是网站项目：`server.js` 是 Node 后端，`public/` 是前端，
`problems*.js` 是题目数据，判题时需要服务器上有 `gcc` 和 `clang-format`。

## 方式一：Docker（VPS、Railway、Render 等）

```bash
docker build -t c-practice .
docker run -d --name c-practice -p 80:8787 c-practice
```

平台若支持 Docker，直接部署本目录即可，平台会注入 `PORT` 环境变量。

## 方式二：云服务器（Ubuntu 示例）

```bash
sudo apt update
sudo apt install -y nodejs npm gcc clang-format
cd program-practice
PORT=8787 node server.js
```

长期运行可用 `nohup node server.js > server.log 2>&1 &` 或配置 systemd / pm2。
云服务器还需在安全组放行对应端口，然后用 `http://服务器IP:端口/` 访问。

## 注意

该网站会在服务器上直接编译并运行访客提交的 C 代码，没有登录和沙箱。
公开到互联网前，建议增加访问口令、限制上传和运行权限，或者只在内网/可信人群中使用。
