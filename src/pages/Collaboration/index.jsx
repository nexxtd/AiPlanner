import React, { useState } from 'react';
import { Button, Input, Card, Typography } from 'antd';
import { UserAddOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Collaboration = () => {
  const [joinCode, setJoinCode] = useState('');

  const handleJoin = () => {
    // Join logic here
    console.log('Joining group with code:', joinCode);
  };

  return (
    <div style={{ padding: '24px' }}>
      <Title level={2}>Collaboration</Title>
      <Text type="secondary" style={{ marginBottom: '32px' }}>
        Create a group, share tasks with everyone, and coordinate in one shared group chat.
      </Text>

      <Card style={{ borderRadius: '16px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
        {/* Remove Create Group button */}

        <Button type="primary" size="large" style={{ width: '200px', marginBottom: '16px' }}>
          Join Group
        </Button>

        <div style={{ marginTop: '16px' }}>
          <Text strong>Join code</Text>
          <Input
            placeholder="e.g. X7B2-L9QF"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value)}
            style={{ marginTop: '8px', width: '100%' }}
          />
        </div>

        <Button
          type="primary"
          size="large"
          style={{ width: '100%', marginTop: '16px' }}
          icon={<UserAddOutlined />}
          onClick={handleJoin}
          disabled={!joinCode.trim()}
        >
          Join
        </Button>
      </Card>
    </div>
  );
};

export default Collaboration;
