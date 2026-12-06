node_modules:
	pnpm install --frozen-lockfile

install: node_modules

serve: install
	pnpm run start

build: install
	pnpm run build

clean:
	rm -rf node_modules .astro
