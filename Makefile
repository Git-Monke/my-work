run:
	npm run run

watch:
	@find ./src/* | entr -r make run
	
