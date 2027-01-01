.DEFAULT_GOAL := help
PORT ?= 8000

.PHONY: help serve

help: ## Show available targets
	@awk 'BEGIN {FS = ":.*## "} /^[a-zA-Z0-9_-]+:.*## / {printf "  \033[1;36m%-10s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)

serve: ## Serve the site locally at http://127.0.0.1:$(PORT)
	python3 -m http.server $(PORT) --bind 127.0.0.1
