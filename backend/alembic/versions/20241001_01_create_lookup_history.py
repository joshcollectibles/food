"""create lookup history

Revision ID: 20241001_01
Revises: 
Create Date: 2024-10-01 00:00:00
"""

from alembic import op
import sqlalchemy as sa

revision = '20241001_01'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        'lookup_history',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('created_at', sa.DateTime(), nullable=False),
        sa.Column('session_id', sa.String(length=128), nullable=False),
        sa.Column('user_id', sa.String(length=128), nullable=True),
        sa.Column('input_address', sa.String(length=255), nullable=False),
        sa.Column('normalized_address', sa.String(length=255), nullable=False),
        sa.Column('lat', sa.Float(), nullable=False),
        sa.Column('lng', sa.Float(), nullable=False),
        sa.Column('snapshot_json', sa.JSON(), nullable=False),
    )
    op.create_index('ix_lookup_history_id', 'lookup_history', ['id'])
    op.create_index('ix_lookup_history_session_id', 'lookup_history', ['session_id'])


def downgrade() -> None:
    op.drop_index('ix_lookup_history_session_id', table_name='lookup_history')
    op.drop_index('ix_lookup_history_id', table_name='lookup_history')
    op.drop_table('lookup_history')
