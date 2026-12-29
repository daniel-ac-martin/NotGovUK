cp = cp -P --preserve=all
version := $(shell jq -r '.version' '../../package.json')
patch_package = sed -Ei 's/"@(not-govuk)\/([^"]+)": "workspace:.+"/"@\1\/\2": "$(version)"/'
strip_package = jq '{ scripts: .scripts, dependencies: .dependencies, devDependencies: .devDependencies }'
build_dir = ./build
dist_dir = ./dist
source_dir = ../..
target_dir = $(build_dir)/skel
sources := $(wildcard \
	$(source_dir)/plopfile.js \
	$(source_dir)/pnpm-lock-committed.yaml \
	$(source_dir)/apps/storybook/vite.config.ts \
)
template_source_dir = $(build_dir)/apps/template
docs_source_dir = $(source_dir)/apps/docs
docs_target_dir = $(target_dir)/apps/docs
docs_targets = \
	$(docs_target_dir)/src/app/app.scss \
	$(docs_target_dir)/src/app/root.tsx \
	$(docs_target_dir)/vite.config.ts \
	$(docs_target_dir)/vite.config.server.ts
skel_deps = \
	$(patsubst $(source_dir)/%,$(target_dir)/%,$(sources)) \
	$(docs_targets)
proto_target_dir = $(build_dir)/skel-prototype
skel_proto_deps = \
	$(proto_target_dir)/src/app/app.scss \
	$(proto_target_dir)/src/app/root.tsx \
	$(proto_target_dir)/vite.config.ts \
	$(proto_target_dir)/vite.config.server.ts
plopfile = $(build_dir)/plopfile.js

.PHONY: all clean debug

all: \
	$(dist_dir)/skel.tar \
	$(dist_dir)/skel-prototype.tar \
	$(dist_dir)/package.base.json \
	$(dist_dir)/package.app.json

debug:
	echo '$(skel_deps)'

clean:
	rm -rf build dist

$(dist_dir)/package.base.json: $(source_dir)/package.json
	mkdir -p '$(@D)'
	$(strip_package) '$(<)' > '$(@)'
	$(patch_package) '$(@)'

$(dist_dir)/package.app.json: $(plopfile) $(build_dir)/.github/workflows/change-assurance.yml
	mkdir -p '$(@D)'
	./node_modules/.bin/plop --plopfile '$(plopfile)' app 'template' 'Template' 'Template.' 'n'
	$(strip_package) '$(template_source_dir)/package.json' > '$(@)'

$(dist_dir)/skel.tar: $(skel_deps)
	mkdir -p '$(@D)'
	cd 'build/' && tar -cf '../$(@)' 'skel/'

$(dist_dir)/skel-prototype.tar: $(skel_proto_deps)
	mkdir -p '$(@D)'
	cd 'build/' && tar -cf '../$(@)' 'skel-prototype/'

$(plopfile): $(source_dir)/plopfile.js
	mkdir -p '$(@D)'
	$(cp) '$(<)' '$(@D)'

$(docs_target_dir)/src/app/root.tsx: $(source_dir)/apps/docs/src/app/root.tsx
	mkdir -p '$(@D)'
	$(cp) '$(<)' '$(@D)'

$(docs_target_dir)/vite.config.ts: $(dist_dir)/package.app.json
	mkdir -p '$(@D)'
	$(cp) '$(docs_source_dir)/vite.config.ts' '$(@D)'

$(docs_target_dir)/%: $(dist_dir)/package.app.json
	mkdir -p '$(@D)'
	$(cp) '$(template_source_dir)/$(*)' '$(@D)'

$(proto_target_dir)/%: $(dist_dir)/package.app.json
	mkdir -p '$(@D)'
	$(cp) '$(template_source_dir)/$(*)' '$(@D)'

$(build_dir)/%: $(source_dir)/%
	mkdir -p '$(@D)'
	$(cp) '$(<)' '$(@D)'

$(target_dir)/%: $(source_dir)/%
	mkdir -p '$(@D)'
	$(cp) '$(<)' '$(@D)'
