function validaFormulario() {
   
    var nome = document.frmcadastro.txtnome.value;
    var expRegNome = new RegExp("^[A-zÁ-ü]{3,}([ ]{1}[[A-zÁ-ü]{2,})+$");
    var fone = document.frmcadastro.txtfone.value;
    var expRegFone = new RegExp("^(?:\\+55\\s?)?(?:\\(?\\d{2}\\)?\\s?)?(?:9\\s?)?\\d{4}[\\s\\-.]?\\d{4}$");
    var email = document.frmcadastro.txtemail.value;
    var expRegEmail = new RegExp("[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])$");

        if (document.frmcadastro.txtnome.value == "" || !expRegNome.test(nome)) {
            alert("Preencha o campo de nome corretamente.");
            document.frmcadastro.txtnome.focus(); 
            return false;
            } else if (document.frmcadastro.txtfone.value == "" || !expRegFone.test(fone)) {
                alert("Preencha o campo telefone corretamente.");
                document.frmcadastro.txtfone.focus();
                return false;
            } else if (document.frmcadastro.txtemail.value == "" || !expRegEmail.test(email)) {
                    alert("Preencha com um e-mail válido.");
                    document.frmcadastro.txtemail.focus();
                    return false;
                } else if (document.frmcadastro.selmotivo.value === "") {
                    alert("Selecione o motivo do contato!");
                    document.frmcadastro.selmotivo.focus();
                    return false;
                    } else if (document.frmcadastro.txacomentario.value == "") {
                        alert("Preencha o campo de comentário!");
                        document.frmcadastro.txacomentario.focus();
                        return false;
                        } else {
                            alert("Enviado com sucesso!");
                            return true;
                            }

}
    /*validação do campo Nome --- validar o valor(value) txtnome que está no frmcadastro dentro do documento(document)*/

   /* if (document.frmcadastro.txtnome.value == "") {
        alert("Preencha o campo Nome!");
        document.frmcadastro.txtnome.focus();
        return false;
    } else if (document.frmcadastro.txtfone.value == "") {
            alert("Preencha o campo Telefone!");
            document.frmcadastro.txtfone.focus();
            return false;
        } else if (document.frmcadastro.txtemail.value == "") {
                alert("Preencha o campo E-mail!");
                document.frmcadastro.txtemail.focus();
                return false;
            } else if (document.frmcadastro.selmotivo.value === "") {
                alert("Selecione o motivo do contato!");
                 document.frmcadastro.selmotivo.focus();
                 return false;
                } else if (document.frmcadastro.txacomentario.value == "") {
                    alert("Preencha o campo de comentário!");
                    document.frmcadastro.txacomentario.focus();
                    return false;
                    }else {
                        alert("Enviado com sucesso!");
                        return true;
                        }*/