<script setup>
</script>

<template>
    <footer class="footer">
        <div class="footer__logo">
            <h2 class=" footer__text logo">QPICK</h2>
        </div>
        <div class="footer__links">
            <a href="#" class="footer__text footer_link">Корзина</a>
            <a href="#" class="footer__text footer_link">Избранное</a>
            <a href="#" class="footer__text footer_link">Контакты</a>
        </div>
        <div class="footer__info">
            <a href="#" class="footer__text footer__info-text">Условия сервиса</a>
            
            <div class="footer__languages">
                <span class="footer__language">🌐</span>
                <a href="#" class="footer__text footer__language">Каз</a>
                <a href="#" class="footer__text footer__language">Рас</a>
                <a href="#" class="footer__text footer__language">Eng</a>
            </div>
        </div>
        <div class="footer__social">
            <a href="#" class="footer__social-icon">
                🌐
            </a>
            <a href="#" class="footer__social-icon">
                🌐
            </a>
            <a href="#" class="footer__social-icon">
                🌐
            </a>
            <a href="#" class="footer__social-icon">
                🌐
            </a>
        </div>
    </footer>
</template>

<style scoped>

.footer{
    display: flex;
    align-items:start ;
    padding: 29px;
    display: flex;
    margin: 0 auto;
    width: 100%;
    max-width: 1200px;
    justify-content: space-between;
    border-radius: 30px 30px 0 0 ;
    background: #FFFFFF;
}

.footer__text{
    font-weight: 400;
    font-style: Regular;
    text-decoration: none;
    font-family: Montserrat;
    color:#101010;

}

.footer__logo{
    padding: 0;
    margin: 0;
}

.logo{
    font-weight: 700;
    font-style: Bold;
    font-size: 25px;
    line-height: 0;
}

.footer__links{
    gap: 10px;
    display: flex;
    flex-direction: column;
}

.footer_link{
    font-size: 17px;
}

.footer__info{
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-self: stretch;
}

.footer__info-text{
    font-size: 17px;
}

.footer__languages {
    display: flex;
    justify-content: space-between;
    
}

.footer__language{
    font-weight: 500;
    font-style: Medium;
    font-size: 15px;
}

.footer__social{
    display: flex;
    gap: 10px;
}

.footer__social-icon{
    text-decoration: none;
}

</style>