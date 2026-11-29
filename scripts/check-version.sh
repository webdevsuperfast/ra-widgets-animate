#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

fail() {
	printf '::error::%s\n' "$*" >&2
	exit 1
}

PLUGIN_VERSION=$(grep -oP "define\(\s*['\"]RA_WIDGETS_ANIMATE_VERSION['\"]\s*,\s*['\"]\K[0-9]+\.[0-9]+(\.[0-9]+)?" ra-widgets-animate.php || true)
HEADER_VERSION=$(grep -oP '^\s*\*\s*Version:\s*\K[0-9]+\.[0-9]+(\.[0-9]+)?' ra-widgets-animate.php || true)
STABLE_TAG=$(grep -oP '^Stable tag:\s*\K[0-9]+\.[0-9]+(\.[0-9]+)?' readme.txt || true)
PACKAGE_VERSION=$(php -r '$data = json_decode( file_get_contents( "package.json" ), true ); echo $data["version"] ?? "";')
LOCK_VERSION=$(php -r '$data = json_decode( file_get_contents( "package-lock.json" ), true ); echo $data["packages"][""]["version"] ?? "";')

[ -n "${PLUGIN_VERSION}" ] || fail "Could not read RA_WIDGETS_ANIMATE_VERSION from ra-widgets-animate.php"

if [ "$#" -gt 0 ]; then
	TAG_VERSION="${1#v}"
	[ "${TAG_VERSION}" = "${PLUGIN_VERSION}" ] || fail "Tag ${1} does not match RA_WIDGETS_ANIMATE_VERSION ${PLUGIN_VERSION}"
fi

check_version() {
	local label="$1"
	local actual="$2"

	[ -n "${actual}" ] || fail "Could not read ${label}"
	[ "${actual}" = "${PLUGIN_VERSION}" ] || fail "${label} ${actual} does not match RA_WIDGETS_ANIMATE_VERSION ${PLUGIN_VERSION}"
}

check_version "Plugin header" "${HEADER_VERSION}"
check_version "readme.txt Stable tag" "${STABLE_TAG}"
check_version "package.json version" "${PACKAGE_VERSION}"
check_version "package-lock.json root version" "${LOCK_VERSION}"

printf 'Version check passed: %s\n' "${PLUGIN_VERSION}"
