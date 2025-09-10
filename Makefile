run:
	npm run preview 

watch:
	@find ./src/* | entr -r make run
	
