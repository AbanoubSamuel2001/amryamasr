        let header =document.querySelector('header');
        window.addEventListener('scroll' ,(event)=>{
            let dist = window.scrollY;
            if(dist>30){
                header.classList.remove('bg-danger');
                header.classList.add('bg-warning');

            }else{
                 header.classList.remove('bg-warning');
                header.classList.add('bg-danger');

            }
        })