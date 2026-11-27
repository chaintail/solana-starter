// Same program for Anchor 1.x (anchor build). Solana Playground currently builds with Anchor 0.29, so students use nft_shop.rs.
use anchor_lang::prelude::*;
use anchor_spl::{
    associated_token::AssociatedToken,
    metadata::{
        create_master_edition_v3, create_metadata_accounts_v3,
        mpl_token_metadata::types::{Creator, DataV2},
        CreateMasterEditionV3, CreateMetadataAccountsV3, Metadata,
    },
    token::{mint_to, Mint, MintTo, Token, TokenAccount},
    token_interface::{burn_checked, BurnChecked},
};

declare_id!("11111111111111111111111111111111");

// Paste the three lines from your app's Program page here.
const MY_TOKEN_MINT: Pubkey = pubkey!("HsNAiabX7mrtKQMLbv4j7q8zm3nCGcUdk4UxECWHRxrr");
const PRICE: u64 = 10;
const NFT_URI: &str = "https://chaintail.github.io/solana-starter/nft/nft.json";
const NFT_NAME: &str = "My First NFT";
const NFT_SYMBOL: &str = "MYNFT";

#[program]
pub mod nft_shop {
    use super::*;

    pub fn mint_nft(ctx: Context<MintNft>) -> Result<()> {
        let decimals = ctx.accounts.payment_mint.decimals;
        let amount = PRICE.checked_mul(10u64.pow(decimals as u32)).unwrap();
        require!(ctx.accounts.payer_tokens.amount >= amount, ShopError::NotEnoughTokens);

        // 1. Take the payment: burn the tokens.
        burn_checked(
            CpiContext::new(ctx.accounts.token_program.key(), BurnChecked {
                mint: ctx.accounts.payment_mint.to_account_info(),
                from: ctx.accounts.payer_tokens.to_account_info(),
                authority: ctx.accounts.payer.to_account_info(),
            }),
            amount,
            decimals,
        )?;

        // 2. Only now sign as the shop: mint the NFT and mark the shop as its verified creator.
        let seeds: &[&[&[u8]]] = &[&[b"shop", &[ctx.bumps.shop]]];
        let shop = ctx.accounts.shop.to_account_info();

        mint_to(
            CpiContext::new_with_signer(ctx.accounts.token_program.key(), MintTo {
                mint: ctx.accounts.nft_mint.to_account_info(),
                to: ctx.accounts.nft_tokens.to_account_info(),
                authority: shop.clone(),
            }, seeds),
            1,
        )?;

        create_metadata_accounts_v3(
            CpiContext::new_with_signer(ctx.accounts.token_metadata_program.key(), CreateMetadataAccountsV3 {
                metadata: ctx.accounts.metadata.to_account_info(),
                mint: ctx.accounts.nft_mint.to_account_info(),
                mint_authority: shop.clone(),
                payer: ctx.accounts.payer.to_account_info(),
                update_authority: shop.clone(),
                system_program: ctx.accounts.system_program.to_account_info(),
                rent: ctx.accounts.rent.to_account_info(),
            }, seeds),
            DataV2 {
                name: NFT_NAME.to_string(),
                symbol: NFT_SYMBOL.to_string(),
                uri: NFT_URI.to_string(),
                seller_fee_basis_points: 0,
                creators: Some(vec![Creator { address: shop.key(), verified: true, share: 100 }]),
                collection: None,
                uses: None,
            },
            false,
            true,
            None,
        )?;

        create_master_edition_v3(
            CpiContext::new_with_signer(ctx.accounts.token_metadata_program.key(), CreateMasterEditionV3 {
                edition: ctx.accounts.master_edition.to_account_info(),
                mint: ctx.accounts.nft_mint.to_account_info(),
                update_authority: shop.clone(),
                mint_authority: shop,
                payer: ctx.accounts.payer.to_account_info(),
                metadata: ctx.accounts.metadata.to_account_info(),
                token_program: ctx.accounts.token_program.to_account_info(),
                system_program: ctx.accounts.system_program.to_account_info(),
                rent: ctx.accounts.rent.to_account_info(),
            }, seeds),
            Some(0),
        )?;
        Ok(())
    }
}

#[derive(Accounts)]
pub struct MintNft<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,
    #[account(mut, address = MY_TOKEN_MINT)]
    pub payment_mint: Account<'info, Mint>,
    #[account(mut, token::mint = payment_mint, token::authority = payer)]
    pub payer_tokens: Account<'info, TokenAccount>,
    /// CHECK: only signs for the NFT, holds no data
    #[account(seeds = [b"shop"], bump)]
    pub shop: UncheckedAccount<'info>,
    #[account(init, payer = payer, mint::decimals = 0, mint::authority = shop, mint::freeze_authority = shop)]
    pub nft_mint: Account<'info, Mint>,
    #[account(init, payer = payer, associated_token::mint = nft_mint, associated_token::authority = payer)]
    pub nft_tokens: Account<'info, TokenAccount>,
    /// CHECK: created by Token Metadata
    #[account(mut, seeds = [b"metadata", token_metadata_program.key().as_ref(), nft_mint.key().as_ref()],
        bump, seeds::program = token_metadata_program.key())]
    pub metadata: UncheckedAccount<'info>,
    /// CHECK: created by Token Metadata
    #[account(mut, seeds = [b"metadata", token_metadata_program.key().as_ref(), nft_mint.key().as_ref(), b"edition"],
        bump, seeds::program = token_metadata_program.key())]
    pub master_edition: UncheckedAccount<'info>,
    pub token_program: Program<'info, Token>,
    pub associated_token_program: Program<'info, AssociatedToken>,
    pub token_metadata_program: Program<'info, Metadata>,
    pub system_program: Program<'info, System>,
    pub rent: Sysvar<'info, Rent>,
}

#[error_code]
pub enum ShopError {
    #[msg("You need more tokens to mint this NFT")]
    NotEnoughTokens,
}
