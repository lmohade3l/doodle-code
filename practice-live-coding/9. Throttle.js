function throttle(fn, delay) {
        let timer = 0;

        return function(...args) {
                if(Date.now() - timer > delay) {
                        timer = Date.now()
                        fn.apply(this , args)
                }
        }
}