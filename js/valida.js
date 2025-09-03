function validaFormulario() {
   
    var nome = document.frmfaleconosco.txtnome.value;
    var expRegNome = new RegExp("^[A-zÁ-ü]{3,}([ ]{1}[[A-zÁ-ü]{2,})+$");

        if (!expRegNome.test(nome)) {
            alert("Preencha o campo de nome corretamente.");
            document.frmfaleconosco.txtnome.focus(); 
            return false;
        }

        var fone = document.frmfaleconosco.txtfone.value;
        var expRegFone = new RegExp("^[(]{1}[1-9]{2}[)]{1}[0-9]{4,5}[-]{1}[0-8]{4}$");

            if (!expRegFone.test(fone)) {
                alert("Preencha o campo telefone corretamente.");
                document.frmfaleconosco.txtfone.focus();
                return false;
            }

            var email = document.frmfaleconosco.txtemail.value;
            var expRegEmail = new RegExp("[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])$");
    
                if (!expRegEmail.test(email)) {
                    alert("Preencha com um e-mail válido.");
                    document.frmfaleconosco.txtemail.focus();
                    return false;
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