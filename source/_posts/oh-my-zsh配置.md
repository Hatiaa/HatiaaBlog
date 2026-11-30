---
title: Oh My Zsh 配置
cover: /images/posts/oh-my-zsh-config/cover.webp
date: 2026-06-08 22:54:14
tags:
  - oh-my-zsh
  - zsh
  - 终端配置
categories:
  - 技术
---

## **1 安装 Oh My Zsh**

### **1.1 安装基本工具**

**安装基本工具**

```shell
# 更新软件源
sudo apt update && sudo apt upgrade -y
# 安装 zsh git curl
sudo apt install zsh git curl -y
```

设置默认终端为 zsh（**注意：不要使用 sudo**）。

```shell
chsh -s /bin/zsh
```

### **1.2 安装 oh-my-zsh**

官网：[http://ohmyz.sh/](http://ohmyz.sh/)。 安装方式任选一个即可。

| Method | Command |
| --- | --- |
| **curl** | `sh -c "$(curl -fsSL https://install.ohmyz.sh/)"` |
| **wget** | `sh -c "$(wget -O- https://install.ohmyz.sh/)"` |
| **fetch** | `sh -c "$(fetch -o - https://install.ohmyz.sh/)"` |

注意：同意使用 Oh-my-zsh 的配置模板覆盖已有的 `.zshrc`。

![](/images/posts/oh-my-zsh-config/202401012224221.webp)

## **2 配置主题**

### **2.1 自定义主题**

主题配置写在 `~/.zshrc` 的 `ZSH_THEME` 字段里。打开配置文件：

```shell
open ~/.zshrc
```

找到 `ZSH_THEME`，把它改成需要使用的主题名。例如：

```shell
ZSH_THEME="haoomz"
```

![](/images/posts/oh-my-zsh-config/202401012235958.webp)

效果如下（`robbyrussell` → `haoomz`）：

![](/images/posts/oh-my-zsh-config/202401012238625.webp)

### **2.2 推荐主题**

你可以在[内置主题样式截图](https://github.com/ohmyzsh/ohmyzsh/wiki/Themes)中查看所有 zsh 内置的主题样式和对应的主题名。这些内置主题已经放在 ～/.oh-my-zsh/themes 目录下，不需要再下载。

```shell
cd ~/.oh-my-zsh/themes && ls
```

![](/images/posts/oh-my-zsh-config/202401012242407.webp)

#### **2.2.1 powerlevel10k**

根据 [What’s the best theme for Oh My Zsh?](https://www.slant.co/topics/7553/~theme-for-oh-my-zsh) 中的排名，以及自定义化、美观程度，强烈建议使用 [powerlevel10k](https://github.com/romkatv/powerlevel10k) 主题。

先下载主题到 oh-my-zsh 的自定义主题目录：

```shell
git clone --depth=1 https://github.com/romkatv/powerlevel10k.git ${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/themes/powerlevel10k
```

然后在 `~/.zshrc` 中把主题项改成：

```shell
ZSH_THEME="powerlevel10k/powerlevel10k"
```

配置生效后，终端会自动引导你配置 `powerlevel10k`。

重新配置该主题使用命令

```shell
p10k configure
```

## **3 安装插件**

`oh-my-zsh` 已经内置了 `git` 插件，内置插件可以在 `～/.oh-my-zsh/plugins` 中查看，下面介绍一下我常用的插件，更多插件可以在 [awesome-zsh-plugins](https://github.com/unixorn/awesome-zsh-plugins) 里查看。

### **3.1 插件推荐**

#### **3.1.1 zsh-autosuggestions**

[zsh-autosuggestions](https://github.com/zsh-users/zsh-autosuggestions) 是一个命令提示插件，当你输入命令时，会自动推测你可能需要输入的命令，按下右键可以快速采用建议。效果如下：

![](/images/posts/oh-my-zsh-config/202401012250028.webp)

安装方式：把插件下载到本地的 `~/.oh-my-zsh/custom/plugins` 目录。

```shell
git clone https://github.com/zsh-users/zsh-autosuggestions ${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-autosuggestions
```

#### **3.1.2 zsh-syntax-highlighting**

[zsh-syntax-highlighting](https://github.com/zsh-users/zsh-syntax-highlighting) 是一个命令语法校验插件，在输入命令的过程中，若指令不合法，则指令显示为红色，若指令合法就会显示为绿色。效果如下：

![](/images/posts/oh-my-zsh-config/202401012252786.webp)

安装方式：把插件下载到本地的 `~/.oh-my-zsh/custom/plugins` 目录。

```shell
git clone https://github.com/zsh-users/zsh-syntax-highlighting.git ${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-syntax-highlighting
```

#### **3.1.3 z**

`oh-my-zsh` 内置了 `z` 插件。`z` 是一个文件夹快捷跳转插件，对于曾经跳转过的目录，只需要输入最终目标文件夹名称，就可以快速跳转，避免再输入长串路径，提高切换文件夹的效率。效果如下：

![](/images/posts/oh-my-zsh-config/202401012254065.webp)

#### **3.1.4 extract**

`oh-my-zsh` 内置了 `extract` 插件。`extract` 用于解压任何压缩文件，不必根据压缩文件的后缀名来记忆压缩软件。使用 `x` 命令即可解压文件，效果如下：

![](/images/posts/oh-my-zsh-config/202401012259966.webp)

#### **3.1.5 web-search**

oh-my-zsh 内置了 `web-search` 插件。`web-search` 能让我们在命令行中使用搜索引擎进行搜索。使用`搜索引擎关键字+搜索内容` 即可自动打开浏览器进行搜索。效果如下：

![](/images/posts/oh-my-zsh-config/202401012302476.webp)

### **3.2 启用插件**

插件安装完成后，继续修改 `~/.zshrc` 中的 `plugins` 列表：

```shell
plugins=(git zsh-autosuggestions zsh-syntax-highlighting z extract web-search)
```

![](/images/posts/oh-my-zsh-config/202401012304774.webp)

**提示**

部分插件需要参考[插件介绍](https://www.haoyep.com/posts/zsh-config-oh-my-zsh/#%e6%8f%92%e4%bb%b6%e4%bb%8b%e7%bb%8d)进行安装。

### **3.3 使配置生效**

主题和插件都修改完成后，执行一次：

```shell
source ~/.zshrc
```

也可以关闭当前终端并重新打开一个新的 Shell。

## **4 Tips**

### **4.1 root 用户**

当你配置好登陆用户的 zsh 后，如果使用`sudo su`命令进入`root`用户的终端，发现还是默认的`bash`。建议在`root`用户的终端下，也安装`oh-my-zsh`，设置与普通用户不同的主题以便区分，插件可以使用一样的。 `root`用户的`~/.zshrc`配置，仅供参考：

```shell
ZSH_THEME="ys"
plugins=(git zsh-autosuggestions zsh-syntax-highlighting z extract web-search)
# 或
plugins=(git colored-man-pages colorize cp man command-not-found sudo suse ubuntu archlinux zsh-navigation-tools z extract history-substring-search python zsh-autosuggestions zsh-syntax-highlighting)
```

### **4.2 配置本地代理**

如果你配置了本地代理，并希望终端的 git 等命令使用代理，那么可以在`~/.zshrc`中添加：

```shell
# 为 curl wget git 等设置代理
proxy () {
  export ALL_PROXY="socks5://127.0.0.1:1089"
  export all_proxy="socks5://127.0.0.1:1089"
}

# 取消代理
unproxy () {
  unset ALL_PROXY
  unset all_proxy
}
```

**提示**

这里假设本地代理的端口是`1089`。

![](/images/posts/oh-my-zsh-config/202401012307093.webp)

以后在使用 `git` 等命令之前，只需要在终端中输入 `proxy` 命令，即可使用本地代理。

#### **4.2.1 WSL 配置本地代理**

```shell
host_ip=$(cat /etc/resolv.conf |grep "nameserver" |cut -f 2 -d " ")
# 为 curl wget git npm apt 等设置代理
proxy () {
  export ALL_PROXY="http://$host_ip:10811"
  export all_proxy="http://$host_ip:10811"
 # echo -e "Acquire::http::Proxy \"http://$host_ip:10811\";" | sudo tee -a /etc/apt/apt.conf > /dev/null
 # echo -e "Acquire::https::Proxy \"http://$host_ip:10811\";" | sudo tee -a /etc/apt/apt.conf > /dev/null
}

# 取消代理
unproxy () {
  unset ALL_PROXY
  unset all_proxy
 # sudo sed -i -e '/Acquire::http::Proxy/d' /etc/apt/apt.conf
 # sudo sed -i -e '/Acquire::https::Proxy/d' /etc/apt/apt.conf
}
```

**注意**

这里假设宿主机局域网 http 代理的端口是`10811`。

### **4.3 卸载 Oh My Zsh**

- 终端输入 ：

```shell
uninstall_oh_my_zsh
Are you sure you want to remove Oh My Zsh? [y/N]  Y
```

- 终端提示信息：

```shell
Removing ~/.oh-my-zsh
Looking for original zsh config...
Found ~/.zshrc.pre-oh-my-zsh -- Restoring to ~/.zshrc
Found ~/.zshrc -- Renaming to ~/.zshrc.omz-uninstalled-20170820200007
Your original zsh config was restored. Please restart your session.
Thanks for trying out Oh My Zsh. It's been uninstalled.
```


### **4.4 手动更新 Oh My Zsh**

- **Oh My Zsh** 的自动更新提示误触关掉了解决办法
- 打开终端输入：

```shell
upgrade_oh_my_zsh
```
