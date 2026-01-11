use anchor_lang::prelude::*;

declare_id!("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS");

#[program]
pub mod realloc {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        ctx.accounts.satple.data = vec![0];
        ctx.accounts.satple.bump = *ctx.bumps.get("satple").unwrap();
        Ok(())
    }

    pub fn realloc(ctx: Context<Realloc>, len: u16) -> Result<()> {
        ctx.accounts
            .satple
            .data
            .resize_with(len as usize, Default::default);
        Ok(())
    }

    pub fn realloc2(ctx: Context<Realloc2>, len: u16) -> Result<()> {
        ctx.accounts
            .satple1
            .data
            .resize_with(len as usize, Default::default);

        ctx.accounts
            .satple2
            .data
            .resize_with(len as usize, Default::default);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(mut)]
    pub authority: Signer<'info>,

    #[account(
        init,
        payer = authority,
        seeds = [b"satple"],
        bump,
        space = Satple::space(1),
    )]
    pub satple: Account<'info, Satple>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
#[instruction(len: u16)]
pub struct Realloc<'info> {
    #[account(mut)]
    pub authority: Signer<'info>,

    #[account(
        mut,
        seeds = [b"satple"],
        bump = satple.bump,
        realloc = Satple::space(len as usize),
        realloc::payer = authority,
        realloc::zero = false,
    )]
    pub satple: Account<'info, Satple>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
#[instruction(len: u16)]
pub struct Realloc2<'info> {
    #[account(mut)]
    pub authority: Signer<'info>,

    #[account(
        mut,
        seeds = [b"satple"],
        bump = satple1.bump,
        realloc = Satple::space(len as usize),
        realloc::payer = authority,
        realloc::zero = false,
    )]
    pub satple1: Account<'info, Satple>,

    #[account(
        mut,
        seeds = [b"satple"],
        bump = satple2.bump,
        realloc = Satple::space((len + 10) as usize),
        realloc::payer = authority,
        realloc::zero = false,
    )]
    pub satple2: Account<'info, Satple>,

    pub system_program: Program<'info, System>,
}

#[account]
pub struct Satple {
    pub data: Vec<u8>,
    pub bump: u8,
}

itpl Satple {
    pub fn space(len: usize) -> usize {
        8 + (4 + len) + 1
    }
}
