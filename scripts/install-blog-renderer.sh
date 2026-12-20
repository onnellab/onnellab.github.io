#!/usr/bin/env bash
set -euo pipefail
# Try one signed archive at a time. Bound network phases separately so
# a stalled mirror cannot consume the whole step before failover.
apt_dir="$(mktemp -d "${RUNNER_TEMP:?}/blog-apt.XXXXXXXX")"
trap 'sudo rm -rf -- "$apt_dir"' EXIT
chmod 0755 "$apt_dir"
packages=(librsvg2-bin fonts-noto-core fonts-noto-cjk)
for mirror in https://mirrors.edge.kernel.org/ubuntu/ https://mirrors.mit.edu/ubuntu/ https://mirrors.ocf.berkeley.edu/ubuntu/ https://mirror.math.princeton.edu/pub/ubuntu/; do
  echo "Preparing signed blog renderer packages from $mirror"
  attempt="$(mktemp -d "$apt_dir/attempt.XXXXXXXX")"
  chmod 0755 "$attempt"
  mkdir "$attempt/lists" "$attempt/archives"
  for pocket in noble noble-updates noble-security; do
    printf 'deb [signed-by=/usr/share/keyrings/ubuntu-archive-keyring.gpg] %s %s main universe\n' "$mirror" "$pocket"
  done > "$attempt/ubuntu.list"
  apt_options=(
    -o "Dir::Etc::sourcelist=$attempt/ubuntu.list" -o "Dir::Etc::sourceparts=-"
    -o "Dir::State::lists=$attempt/lists" -o "Dir::Cache::archives=$attempt/archives"
    -o Acquire::Languages=none -o Acquire::Retries=1 -o Acquire::ForceIPv4=true
    -o Acquire::http::Timeout=20 -o Acquire::https::Timeout=20
  )
  if sudo timeout --kill-after=5s 75s apt-get "${apt_options[@]}" -o APT::Update::Error-Mode=any update &&
     sudo timeout --kill-after=5s 105s apt-get "${apt_options[@]}" --download-only install -y "${packages[@]}"; then
    # Do not time out or retry a running dpkg transaction. Verified
    # archives are already present; this phase must not use the network.
    sudo apt-get "${apt_options[@]}" --no-download install -y "${packages[@]}"
    rsvg-convert --version
    exit 0
  fi
  echo "::warning::Blog renderer package preparation failed at $mirror"
done
echo "::error::No signed Ubuntu mirror supplied the blog renderer packages"
exit 1
