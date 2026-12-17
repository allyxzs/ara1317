.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1317 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1317 demo
grafico:
	./bin/ara1317 grafico assets/grafico.svg
serve:
	./bin/ara1317 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1317 grafico > /tmp/ara1317-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1317-grafico-check.svg
	./bin/ara1317 demo > /dev/null
	./bin/ara1317 analyze exemplo/registros.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
