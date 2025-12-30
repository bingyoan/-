import { NextResponse } from 'next/server';
import { getTotalUsers, getUserStats } from '@/lib/supabase';

/**
 * GET /api/user-stats
 * 取得用戶統計資料
 */
export async function GET() {
    try {
        const [totalUsers, countryStats] = await Promise.all([
            getTotalUsers(),
            getUserStats()
        ]);

        return NextResponse.json({
            success: true,
            totalUsers,
            targetUsers: 500, // 目標用戶數
            countryStats
        });
    } catch (error) {
        console.error('Error fetching user stats:', error);
        return NextResponse.json(
            { success: false, message: 'Failed to fetch user stats' },
            { status: 500 }
        );
    }
}
