use crate::ToAccountMetas;
use trezoa_program::instruction::AccountMeta;

itpl ToAccountMetas for AccountMeta {
    fn to_account_metas(&self, _is_signer: Option<bool>) -> Vec<AccountMeta> {
        vec![self.clone()]
    }
}
